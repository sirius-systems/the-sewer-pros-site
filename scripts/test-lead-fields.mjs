#!/usr/bin/env node
/**
 * Offline test of the lead function's GHL calls (lib/forms/lead-server.ts) against a MOCK
 * GoHighLevel and a MOCK Turnstile. No network, no real credentials, no real contact.
 * Checks the notification-email custom fields, the order (fields and note before the tag) and
 * the remove-then-add of the market tag. Usage: node scripts/test-lead-fields.mjs
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const repo = process.cwd()
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lead-fn-'))
fs.mkdirSync(path.join(tmp, 'lib/forms'), { recursive: true })
for (const [name, fix] of [
  ['sms-consent.ts', (s) => s],
  ['form-rules.ts', (s) => s],
  ['lead-server.ts', (s) => s.replace("from './sms-consent'", "from './sms-consent.mts'").replace("from './form-rules'", "from './form-rules.mts'")],
]) {
  fs.writeFileSync(path.join(tmp, 'lib/forms', name.replace('.ts', '.mts')), fix(fs.readFileSync(path.join(repo, 'lib/forms', name), 'utf8')))
}
const { handleLead, createRateLimiter } = await import(pathToFileURL(path.join(tmp, 'lib/forms/lead-server.mts')).href)
const rules = await import(pathToFileURL(path.join(tmp, 'lib/forms/form-rules.mts')).href)

const BASE = 'https://www.example.test'
let calls = []
let mode = 'ok'
const mockFetch = async (url, init = {}) => {
  const u = String(url)
  if (u.includes('/turnstile/')) return new Response('{"success":true}', { status: 200 })
  const p = u.replace('http://mock.ghl', '')
  const body = init.body === undefined ? undefined : JSON.parse(init.body)
  calls.push({ method: init.method, path: p, body })
  if (p === '/contacts/upsert') return new Response(`{"new":${mode === 'tags-fail-new'},"contact":{"id":"c1"}}`, { status: 200 })
  if (mode === 'tags-fail' && p.endsWith('/tags') && init.method === 'POST') return new Response('{}', { status: 500 })
  if (mode === 'tags-fail-new' && p.endsWith('/tags') && init.method === 'POST') return new Response('{}', { status: 500 })
  if (mode === 'note-fail' && p.endsWith('/notes') && !String(init.body).includes('ATTENTION')) return new Response('{}', { status: 500 })
  if (mode === 'remove-fail' && init.method === 'DELETE') return new Response('{}', { status: 500 })
  return new Response('{}', { status: 201 })
}
const env = {
  GHL_PRIVATE_INTEGRATION_TOKEN: 'pit-FAKE',
  GHL_LOCATION_ID: 'LOCFAKE',
  TURNSTILE_SECRET_KEY: 'fake',
  TURNSTILE_VERIFY_URL: 'http://mock.turnstile/turnstile/v0/siteverify',
  GHL_API_BASE: 'http://mock.ghl',
}
const payload = (over = {}) => ({
  marketId: 'st-louis-mo',
  issue: 'svc-sewer-camera-inspection',
  followUp: '',
  firstName: 'Testfirst',
  lastName: '',
  phone: '(314) 555-0199',
  email: '',
  zip: '63101',
  contactMethod: 'call',
  appointmentWindow: '',
  message: 'Basement drain backs up',
  sourcePath: '/services/sewer-camera-inspection/',
  smsNonMarketingConsent: false,
  smsMarketingConsent: false,
  smsConsentVersion: 'sms-consent-v2',
  formType: 'contact_request',
  spRef: '',
  turnstileToken: 'ok',
  formOpenedAt: Date.now() - 60000,
  ...over,
})
let n = 0
let errors = []
const send = async (over) => {
  calls = []
  const req = new Request(`${BASE}/api/lead`, {
    method: 'POST',
    headers: { Origin: BASE, 'Content-Type': 'application/json', 'CF-Connecting-IP': `10.0.1.${++n}` },
    body: JSON.stringify(payload(over)),
  })
  const res = await handleLead(req, env, { fetchImpl: mockFetch, log: () => {}, logError: (l) => errors.push(l), limiter: createRateLimiter() })
  return { status: res.status, text: await res.text() }
}
let fail = 0
const check = (name, ok, extra = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + extra}`)
  if (!ok) fail += 1
}
const fieldsOf = () => Object.fromEntries(calls.find((c) => c.path === '/contacts/upsert').body.customFields.map((f) => [f.key, f.fieldValue]))
const seq = () => calls.map((c) => `${c.method} ${c.path.replace('c1', 'ID')}`)

let r = await send()
check('valid lead: 200 {"ok":true}', r.status === 200 && r.text === '{"ok":true}', r.text)
let f = fieldsOf()
check('service_requested is the label, not the id', f.service_requested === 'Sewer Camera Inspection', f.service_requested)
check('inquiry_message, service_location (ZIP), market label, preferred contact and source page are written', f.inquiry_message === 'Basement drain backs up' && f.service_location === 'ZIP 63101' && f.market === 'St. Louis' && f.preferred_contact_method === 'Call' && f.source_page === '/services/sewer-camera-inspection/', JSON.stringify(f))
check('no SMS consent field is written when no box was checked', !('sms_marketing_consent' in f) && !('sms_consent_timestamp' in f))
const s = seq()
check(
  'order: upsert, note, remove market tag, add tags',
  JSON.stringify(s) === JSON.stringify(['POST /contacts/upsert', 'POST /contacts/ID/notes', 'DELETE /contacts/ID/tags', 'POST /contacts/ID/tags']),
  s.join(' > '),
)
check('remove call carries only the market tag', JSON.stringify(calls[2].body) === '{"tags":["market-st-louis"]}', JSON.stringify(calls[2].body))
check('add call carries website-lead, form-contact and the market tag', JSON.stringify(calls[3].body) === '{"tags":["website-lead","form-contact","market-st-louis"]}', JSON.stringify(calls[3].body))

r = await send({ message: '', zip: '', issue: 'not-sure', formType: 'general_service', serviceLocation: 'Escondido', marketId: 'san-diego-ca' })
f = fieldsOf()
check('empty message is still written as an empty value; survey location label is used; not-sure maps to a label', f.inquiry_message === '' && f.service_location === 'Escondido' && f.service_requested === 'Not sure', JSON.stringify(f))

r = await send({ marketId: '', sourcePath: '/contact/' })
check('no known market: no remove call, no market tag', !seq().some((x) => x.startsWith('DELETE')) && !JSON.stringify(calls).includes('market-'), seq().join(' > '))

mode = 'remove-fail'
r = await send()
check('a failed remove call does not fail the lead and the tags are still added', r.text === '{"ok":true}' && seq().at(-1) === 'POST /contacts/ID/tags', r.text + ' ' + seq().join(' > '))

/* ---- item 1: consent values ---- */
const consentKeys = ['sms_nonmarketing_consent', 'sms_marketing_consent', 'sms_consent_version', 'sms_consent_timestamp']
r = await send({ smsNonMarketingConsent: true })
f = fieldsOf()
check('only non-marketing checked: non-marketing is "yes", marketing is not sent', f.sms_nonmarketing_consent === 'yes' && !('sms_marketing_consent' in f), JSON.stringify(f))
check('a checked box writes the version and an ISO 8601 timestamp', f.sms_consent_version === 'sms-consent-v2' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d+Z$/.test(f.sms_consent_timestamp ?? ''), JSON.stringify(f))
r = await send({ smsMarketingConsent: true, smsNonMarketingConsent: true })
f = fieldsOf()
check('both checked: both are exactly "yes"', f.sms_nonmarketing_consent === 'yes' && f.sms_marketing_consent === 'yes')
r = await send()
f = fieldsOf()
check('neither checked: none of the four consent fields is in the request, so a stored yes is not overwritten', consentKeys.every((k) => !(k in f)), JSON.stringify(f))
check('neither checked: no value "no", "false" or empty is sent for any consent field', !JSON.stringify(calls.find((c) => c.path === '/contacts/upsert').body).includes('"no"'))

/* ---- item 4 and 5: service_requested and service_location ---- */
r = await send({ zip: '63101', serviceLocation: '' })
f = fieldsOf()
check('ZIP only: service_location is "ZIP 63101", never a bare ZIP', f.service_location === 'ZIP 63101', f.service_location)
r = await send({ zip: '', serviceLocation: 'Escondido' })
f = fieldsOf()
check('city only: service_location is the city', f.service_location === 'Escondido', f.service_location)
r = await send({ zip: '', serviceLocation: '' })
f = fieldsOf()
check('neither: service_location is empty', f.service_location === '', JSON.stringify(f.service_location))
for (const [id, label] of [['sewer-backup', 'Sewer backup or recurring blockage'], ['svc-sewer-cleaning', 'Sewer Cleaning'], ['prepurchase', 'Home-buyer sewer scope'], ['svc-pre-purchase-sewer-inspection', 'Pre-Purchase Inspection']]) {
  await send({ issue: id })
  check(`service_requested for ${id} is the display name`, fieldsOf().service_requested === label, fieldsOf().service_requested)
}

/* ---- item 6: appointment window label, item 8: postalCode, item 11: attribution ---- */
await send({ appointmentWindow: 'weekday-morning', zip: '63101', utmSource: 'google', utmMedium: 'cpc', utmCampaign: 'spring', referrer: 'https://www.google.com/' })
const up = calls.find((c) => c.path === '/contacts/upsert').body
f = fieldsOf()
check('appointment window is stored as a readable label', f.preferred_appointment_window === 'Weekday morning', f.preferred_appointment_window)
check('the note carries the label, not the code', calls.find((c) => c.path.endsWith('/notes')).body.body.includes('Preferred appointment window: Weekday morning'))
check('a valid ZIP is sent to the standard postalCode', up.postalCode === '63101', String(up.postalCode))
check('utm and referrer fields are written when captured', f.utm_source === 'google' && f.utm_medium === 'cpc' && f.utm_campaign === 'spring' && f.referrer === 'https://www.google.com/', JSON.stringify(f))
await send({ zip: '', appointmentWindow: '' })
check('no ZIP: no postalCode; no attribution: no utm fields', !('postalCode' in calls.find((c) => c.path === '/contacts/upsert').body) && !('utm_source' in fieldsOf()))

/* ---- item 7: name split ---- */
const names = [
  ['Mary Test', 'Mary', 'Test'],
  ['Mary', 'Mary', undefined],
  ['Mary Ann Smith-Jones', 'Mary', 'Ann Smith-Jones'],
  ['  Mary   Test  ', 'Mary', 'Test'],
  ["Sean O'Brien", 'Sean', "O'Brien"],
]
for (const [input, first, last] of names) {
  await send({ firstName: input, lastName: '' })
  const body = calls.find((c) => c.path === '/contacts/upsert').body
  check(`name "${input}" -> first ${first} / last ${last ?? '(none)'}`, body.firstName === first && body.lastName === last, JSON.stringify([body.firstName, body.lastName]))
}
check('splitName helper matches', JSON.stringify(rules.splitName('Mary Ann Smith-Jones')) === '{"firstName":"Mary","lastName":"Ann Smith-Jones"}')

/* ---- item 9: phone rule is one function shared by the client and server ---- */
const phoneCases = [['(314) 555-0199', true], ['314-555-0199', true], ['1 314 555 0199', true], ['+44 20 7946 0958', true], ['3145550199123', false], ['314555019', false], ['', false], ['abc', false]]
check('isValidPhone agrees with the server on every case', phoneCases.every(([p, ok]) => rules.isValidPhone(p) === ok), JSON.stringify(phoneCases.filter(([p, ok]) => rules.isValidPhone(p) !== ok)))
for (const [p, ok] of phoneCases) {
  r = await send({ phone: p })
  if ((r.status === 200) !== ok) check(`server and client disagree on "${p}"`, false)
}
check('server accepts exactly what the client accepts', true)

/* ---- item 2: tag and note failures are not silent ---- */
mode = 'tags-fail'
errors = []
r = await send()
check('tags fail twice: the visitor still sees success (contact saved)', r.text === '{"ok":true}', r.text)
check('tags are retried once before giving up', calls.filter((c) => c.method === 'POST' && c.path.endsWith('/tags')).length === 2, seq().join(' > '))
check('a structured error line with the lead-incomplete marker, request id and step is logged (no personal data)', errors.length === 1 && /"marker":"lead-incomplete"/.test(errors[0]) && /"step":"ghl-tags-failed"/.test(errors[0]) && /"requestId"/.test(errors[0]) && !/Testfirst|555|63101|Basement/.test(errors[0]), errors.join('|'))
check('an ATTENTION note is left on the contact so it is visible in GHL', calls.some((c) => c.path.endsWith('/notes') && String(c.body.body).startsWith('ATTENTION')))
mode = 'tags-fail-new'
errors = []
r = await send()
check('new contact with tag failure: the upsert-with-tags fallback is tried', calls.filter((c) => c.path === '/contacts/upsert').length === 2 && Array.isArray(calls.filter((c) => c.path === '/contacts/upsert')[1].body.tags), seq().join(' > '))
mode = 'note-fail'
errors = []
r = await send()
check('note fails: retried once, logged as ghl-note-failed, visitor still sees success', r.text === '{"ok":true}' && /ghl-note-failed/.test(errors.join('')) && calls.filter((c) => c.path.endsWith('/notes') && !String(c.body.body).startsWith('ATTENTION')).length === 2)
mode = 'ok'

console.log(fail === 0 ? '\nAll checks passed.' : `\n${fail} check(s) failed.`)
fs.rmSync(tmp, { recursive: true, force: true })
process.exit(fail === 0 ? 0 : 1)
