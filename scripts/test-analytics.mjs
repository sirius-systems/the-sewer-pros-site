#!/usr/bin/env node
/**
 * Offline test of the GA4 event layer (lib/analytics) and the way the forms use it.
 * Copies the analytics modules to a temp folder as .mts, fakes `window` and `gtag`, and checks:
 * no event without a measurement id, none off the canonical host, PII and unknown keys dropped
 * (including a ZIP, a 10-digit phone and a query string), generate_lead never for careers,
 * lead_type derivation (no commercial), and static wiring checks on the three forms.
 * Usage: node scripts/test-analytics.mjs
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const repo = process.cwd()
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ga-'))
fs.mkdirSync(path.join(tmp, 'lib/analytics'), { recursive: true })
for (const name of ['events', 'pii', 'host', 'track', 'lead-type']) {
  const src = fs.readFileSync(path.join(repo, 'lib/analytics', `${name}.ts`), 'utf8').replace(/from '\.\/([\w-]+)'/g, "from './$1.mts'")
  fs.writeFileSync(path.join(tmp, 'lib/analytics', `${name}.mts`), src)
}
const load = (n) => import(pathToFileURL(path.join(tmp, 'lib/analytics', `${n}.mts`)).href)
const track = await load('track')
const host = await load('host')
const leadType = await load('lead-type')
const pii = await load('pii')
const events = await load('events')

let fail = 0
const check = (name, ok, extra = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + extra}`)
  if (!ok) fail += 1
}

let sent = []
process.env.NODE_ENV = 'production' // the guard throws in development and drops in production
const setup = ({ id, site = 'https://thesewerpros.com', hostname = 'thesewerpros.com' }) => {
  if (id === undefined) delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  else process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = id
  if (site === null) delete process.env.NEXT_PUBLIC_SITE_URL
  else process.env.NEXT_PUBLIC_SITE_URL = site
  sent = []
  globalThis.window = { location: { hostname }, gtag: (cmd, name, params) => sent.push({ cmd, name, params }) }
}
const warn = console.warn
console.warn = () => {}
console.error = () => {}

// Measurement id and host guard
setup({ id: undefined })
track.trackLeadGenerated('contact_request', { lead_type: 'general', market_id: 'st-louis-mo' })
check('no event when the measurement id is unset', sent.length === 0)
setup({ id: 'G-TEST000000', hostname: 'the-sewer-pros-site.pages.dev' })
track.trackLeadGenerated('contact_request', { lead_type: 'general', market_id: 'st-louis-mo' })
check('no event on a pages.dev preview host even with an id', sent.length === 0)
setup({ id: 'G-TEST000000', hostname: 'localhost' })
track.trackPhoneClick('footer', {})
check('no event on localhost', sent.length === 0)
setup({ id: 'G-TEST000000', site: null })
track.trackPhoneClick('footer', {})
check('no event when the canonical origin is not configured', sent.length === 0)
setup({ id: 'G-TEST000000', hostname: 'www.thesewerpros.com' })
track.trackPhoneClick('footer', {})
check('no event on a non-canonical host (www)', sent.length === 0)
setup({ id: 'G-TEST000000' })
track.trackPhoneClick('footer', { market_id: 'st-louis-mo' })
check('an event is sent on the canonical host', sent.length === 1 && sent[0].name === 'phone_click' && sent[0].params.cta_location === 'footer', JSON.stringify(sent))
check('analyticsHostname reads the host from the site URL', host.analyticsHostname('https://thesewerpros.com') === 'thesewerpros.com' && host.analyticsHostname('') === undefined && host.analyticsHostname('nonsense') === undefined)

// PII and unknown keys
setup({ id: 'G-TEST000000' })
track.track('phone_click', { market_id: 'st-louis-mo', zip: '63101', phone: '3145550199', email: 'a@b.com', message: 'hello', sp_ref: 'x' })
const p = sent[0]?.params ?? {}
check('unknown keys (zip, phone, email, message, sp_ref) are dropped', !('zip' in p) && !('phone' in p) && !('email' in p) && !('message' in p) && !('sp_ref' in p) && p.market_id === 'st-louis-mo', JSON.stringify(p))
for (const [label, key, value] of [
  ['a ZIP string', 'location_id', 'ZIP 63101'],
  ['a bare ZIP', 'service_id', '63101'],
  ['a ZIP+4', 'location_id', '63101-1234'],
  ['a 10-digit phone', 'audience_id', '3145550199'],
  ['a formatted phone', 'audience_id', '(314) 555-0199'],
  ['an email', 'audience_id', 'a@b.com'],
  ['a street address', 'location_id', '123 Main Street'],
  ['a query string on page_path', 'page_path', '/contact/thank-you/?market=st-louis-mo'],
  ['free text', 'audience_id', 'x'.repeat(120)],
]) {
  setup({ id: 'G-TEST000000' })
  track.track('cta_click', { [key]: value })
  check(`${label} in ${key} is refused`, !(key in (sent[0]?.params ?? {})), JSON.stringify(sent[0]?.params))
}
setup({ id: 'G-TEST000000' })
track.track('page_view', { page_path: '/services/sewer-camera-inspection/', location_id: 'loc-sd-escondido', service_id: 'svc-sewer-camera-inspection' })
check('legitimate identifiers and a trailing-slash path pass the PII guard', sent[0]?.params.page_path === '/services/sewer-camera-inspection/' && sent[0]?.params.location_id === 'loc-sd-escondido' && sent[0]?.params.service_id === 'svc-sewer-camera-inspection', JSON.stringify(sent[0]?.params))

// Lead and careers events
setup({ id: 'G-TEST000000' })
track.trackLeadGenerated('contact_request', { lead_type: 'pre_purchase', market_id: 'las-vegas-nv', service_id: 'svc-pre-purchase-sewer-inspection' })
check('generate_lead carries form_type, lead_type and market_id', sent.length === 1 && sent[0].name === 'generate_lead' && sent[0].params.form_type === 'contact_request' && sent[0].params.lead_type === 'pre_purchase' && sent[0].params.market_id === 'las-vegas-nv', JSON.stringify(sent))
setup({ id: 'G-TEST000000' })
track.trackLeadGenerated('careers', { lead_type: 'general', market_id: 'st-louis-mo' })
check('generate_lead never fires for the careers form type', sent.length === 0)
setup({ id: 'G-TEST000000' })
track.trackCareersApplication({ market_id: 'san-diego-ca' })
check('careers fires careers_application (lead_type careers) and no generate_lead', sent.length === 1 && sent[0].name === 'careers_application' && sent[0].params.lead_type === 'careers' && sent[0].params.form_type === 'careers' && !sent.some((e) => e.name === 'generate_lead'), JSON.stringify(sent))
setup({ id: 'G-TEST000000' })
track.trackFormError('contact_request', 'turnstile', { market_id: 'st-louis-mo' })
check('form_error carries an error_type enum and no lead', sent.length === 1 && sent[0].name === 'form_error' && sent[0].params.error_type === 'turnstile')
setup({ id: 'G-TEST000000' })
track.trackEmailClick('footer', { market_id: 'st-louis-mo' })
check('email_click carries cta_location and market, never an address', sent[0]?.name === 'email_click' && !JSON.stringify(sent[0].params).includes('@'))

// Queue before gtag.js loads
setup({ id: 'G-TEST000000' })
globalThis.window = { location: { hostname: 'thesewerpros.com' } }
track.trackPhoneClick('header', { market_id: 'st-louis-mo' })
const q = (globalThis.window.dataLayer ?? []).map((a) => a[0])
check('an event before gtag.js loads is queued after js, set and config, in order', typeof globalThis.window.gtag === 'function' && JSON.stringify(q) === '["js","set","config","event"]', JSON.stringify(q))
const cfg = (globalThis.window.dataLayer ?? []).find((a) => a[0] === 'config')
check('config disables page_view, Google Signals and ad personalization', cfg?.[2]?.send_page_view === false && cfg?.[2]?.allow_google_signals === false && cfg?.[2]?.allow_ad_personalization_signals === false, JSON.stringify(cfg))

// Vocabulary
const eventsSrc = fs.readFileSync(path.join(repo, 'lib/analytics/events.ts'), 'utf8')
check('form_submit is retired from the event vocabulary', !/'form_submit'/.test(eventsSrc) && /'generate_lead'/.test(eventsSrc) && /'careers_application'/.test(eventsSrc))
check('lead_type vocabulary is general, inspection, pre_purchase, careers (no commercial)', /LeadType = 'general' \| 'inspection' \| 'pre_purchase' \| 'careers'/.test(eventsSrc) && !/commercial/i.test(eventsSrc))
check('error_type is an allowed parameter', events.ALLOWED_PARAMETERS.includes('error_type'))
check('deriveLeadType: pre-purchase service, issue and audience', ['svc-pre-purchase-sewer-inspection'].every((s) => leadType.deriveLeadType({ serviceId: s }) === 'pre_purchase') && leadType.deriveLeadType({ issue: 'prepurchase' }) === 'pre_purchase' && leadType.deriveLeadType({ issue: 'agent-inspector' }) === 'pre_purchase' && leadType.deriveLeadType({ audienceId: 'aud-real-estate-agents' }) === 'pre_purchase')
check('deriveLeadType: inspection, camera, locating, diagnosis', ['svc-sewer-camera-inspection', 'svc-sewer-line-locating', 'svc-sewer-cleaning-camera-inspection', 'svc-recurring-sewer-backup-diagnosis'].every((s) => leadType.deriveLeadType({ serviceId: s }) === 'inspection') && leadType.deriveLeadType({ issue: 'sewer-backup' }) === 'inspection')
check('deriveLeadType: everything else is general', leadType.deriveLeadType({ serviceId: 'svc-hydro-jetting' }) === 'general' && leadType.deriveLeadType({ issue: 'slow-drains' }) === 'general' && leadType.deriveLeadType({}) === 'general' && leadType.deriveLeadType({ issue: 'multi-unit' }) === 'general')

// Static wiring of the forms
const read = (f) => fs.readFileSync(path.join(repo, f), 'utf8')
const contact = read('components/sections/ContactForm.tsx')
const survey = read('components/sections/SurveyLeadForm.tsx')
const careers = read('components/sections/CareersForm.tsx')
const inOk = (src, token) => {
  const i = src.indexOf(token)
  const ok = src.lastIndexOf('if (result.ok)', i)
  return i > -1 && ok > -1 && ok < i && !/catch|finally/.test(src.slice(ok, i))
}
check('contact and survey fire generate_lead only inside the result.ok branch, guarded by a ref', inOk(contact, 'trackLeadGenerated') && inOk(survey, 'trackLeadGenerated') && /leadSent\.current/.test(contact) && /leadSent\.current/.test(survey))
check('careers fires careers_application once (ref) and never generate_lead', /trackCareersApplication/.test(careers) && /applicationSent\.current/.test(careers) && !/trackLeadGenerated/.test(careers))
check('no code calls the retired trackFormSubmitted or form_submit', ![contact, survey, careers].some((s) => /trackFormSubmitted|form_submit/.test(s)) && !/trackFormSubmitted/.test(read('lib/analytics/track.ts')))
check('thank-you pages send no lead event', !fs.readdirSync(path.join(repo, 'app/contact/thank-you')).some((f) => /generate_lead|trackLead/.test(read(`app/contact/thank-you/${f}`))))
check('every form failure path reports an error_type', ['validation', 'turnstile', 'rejected', 'network'].every((t) => [contact, survey, careers].every((s) => s.includes(`'${t}'`))))
check('the three forms fire form_start from a once-only guard', /started/.test(contact) && /started/.test(survey) && /started/.test(careers))
const analytics = read('components/tracking/Analytics.tsx')
const trackSrc = read('lib/analytics/track.ts')
check('gtag is configured with Google Signals and ad personalization off; Analytics loads only on the canonical host', /allow_google_signals: false/.test(trackSrc) && /allow_ad_personalization_signals: false/.test(trackSrc) && /isAnalyticsHost/.test(analytics))
check('events sent before gtag.js loads are queued (ensureGtag) so the first page_view is not lost', /ensureGtag/.test(trackSrc) && /ensureGtag/.test(analytics))

console.warn = warn
console.log(fail === 0 ? '\nAll checks passed.' : `\n${fail} check(s) failed.`)
fs.rmSync(tmp, { recursive: true, force: true })
process.exit(fail === 0 ? 0 : 1)
