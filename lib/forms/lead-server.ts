/**
 * Server side of the lead forms: validation, GoHighLevel (GHL) mapping and the
 * HTTP handler. It runs in the Cloudflare Pages Function `functions/api/lead.ts`
 * and never in browser code, because it holds the GHL token.
 *
 * Data flow: browser form -> POST /api/lead (same origin) -> validation and spam
 * checks -> GHL contact upsert -> add tags -> add note -> generic reply.
 *
 * Secrets come from environment variables (GHL_PRIVATE_INTEGRATION_TOKEN,
 * GHL_LOCATION_ID). Nothing here prints, logs or returns a secret, a name, a
 * phone number, an email address, a message or a consent value. The only things
 * logged are a request id and numeric status codes.
 *
 * GHL API (checked against HighLevel's developer docs on 2026-10-12):
 * - base URL https://services.leadconnectorhq.com, headers
 *   `Authorization: Bearer <Private Integration token>` and `Version: 2021-07-28`
 * - POST /contacts/upsert (create or update by phone or email, follows the
 *   location's "Allow Duplicate Contact" setting), scope contacts.write. Custom
 *   fields are sent as `{ key: "<unique_key>", fieldValue }` with NO `contact.`
 *   prefix: tested against the live API on 2026-10-12, a key with the prefix is
 *   accepted (HTTP 201) but silently ignored, while the bare key, the field id
 *   and id plus key all store the value. GHL also ignores a key that names a
 *   field that does not exist, with no error, so the consent record is always
 *   repeated in the note as well.
 * - POST /contacts/{id}/tags (adds tags; the upsert `tags` field would overwrite
 *   every existing tag, so tags are added with this call instead)
 * - POST /contacts/{id}/notes (the free-text details)
 * Do Not Disturb (`dnd`, `dndSettings`) is deliberately NOT set: the docs describe
 * it as a channel block, not a consent record, so consent is kept in custom
 * fields instead.
 */
import { SMS_CONSENT_ACCEPTED_VERSIONS, SMS_CONSENT_VERSION } from './sms-consent'
import { appointmentWindowLabel, consentFieldValues, formatServiceLocation, normalizePhone, splitName } from './form-rules'

export { normalizePhone }

/* ---------------------------------------------------------------------------
   Configuration
   ------------------------------------------------------------------------- */

export interface LeadEnv {
  GHL_PRIVATE_INTEGRATION_TOKEN?: string
  GHL_LOCATION_ID?: string
  /** Cloudflare Turnstile secret key. Server only. Without it the function refuses every lead. */
  TURNSTILE_SECRET_KEY?: string
  /** Test hook only: points the Turnstile check at a mock server. Leave unset in production. */
  TURNSTILE_VERIFY_URL?: string
  /** Test hook only: points the GHL calls at a mock server. Leave unset in production. */
  GHL_API_BASE?: string
}

export const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
export const GHL_BASE = 'https://services.leadconnectorhq.com'
export const GHL_VERSION = '2021-07-28'

/**
 * PLACEHOLDER FOR PER-MARKET ROUTING (owner has not decided yet).
 * Today every lead goes to the single location in GHL_LOCATION_ID. The market is
 * recorded as a custom field and a tag only. To route a market elsewhere later,
 * add an entry to `byMarket` (the name of an environment variable that holds
 * that market's location id) and read it in `locationIdFor`. Do not create
 * separate addresses or pipelines until the owner decides.
 */
export const LEAD_ROUTING: {
  defaultLocationEnv: 'GHL_LOCATION_ID'
  byMarket: Partial<Record<'st-louis' | 'san-diego' | 'las-vegas', string>>
} = {
  defaultLocationEnv: 'GHL_LOCATION_ID',
  byMarket: {},
}

/** Custom field keys. Create these in GHL (Settings, Custom Fields) as single-line text fields. */
export const GHL_CUSTOM_FIELD_KEYS = [
  'preferred_contact_method',
  'sms_nonmarketing_consent',
  'sms_marketing_consent',
  'sms_consent_version',
  'sms_consent_timestamp',
  'market',
  'source_page',
  // Merge fields for the GHL notification email (a note cannot be merged into an email).
  'service_requested',
  'inquiry_message',
  'service_location',
  'preferred_appointment_window',
  // Attribution (only written when captured; the GHL fields must exist).
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'referrer',
] as const

/** Keys that are always written, even when empty, so a repeat inquiry never leaves the last one's value in the email. */
const ALWAYS_WRITTEN_KEYS: readonly string[] = ['service_requested', 'inquiry_message', 'service_location', 'preferred_appointment_window']

/**
 * Display labels for the `issue` value each form sends (ContactForm `ISSUES`, SurveyLeadForm
 * `SERVICE_PILLS`, plus `not-sure`). scripts/verify-lead-routing.mjs checks every value has a label.
 */
export const ISSUE_LABELS: Record<string, string> = {
  'sewer-backup': 'Sewer backup or recurring blockage',
  'slow-drains': 'Slow drains',
  'svc-sewer-camera-inspection': 'Sewer Camera Inspection',
  prepurchase: 'Home-buyer sewer scope',
  'svc-hydro-jetting': 'Hydro Jetting',
  'svc-sewer-cleaning': 'Sewer Cleaning',
  'svc-sewer-line-locating': 'Sewer Line Locating',
  'svc-sewer-cleaning-camera-inspection': 'Cleaning & Camera Inspection',
  'svc-drain-cleaning': 'Drain Cleaning',
  'svc-pre-purchase-sewer-inspection': 'Pre-Purchase Inspection',
  'svc-recurring-sewer-backup-diagnosis': 'Recurring Backup Diagnosis',
  'svc-preventative-sewer-maintenance': 'Preventative Maintenance',
  'multi-unit': 'Rental or multifamily property',
  'agent-inspector': 'Agent or inspector coordination',
  other: 'Something else',
  'not-sure': 'Not sure',
}

const KNOWN_CONSENT_VERSIONS: readonly string[] = SMS_CONSENT_ACCEPTED_VERSIONS
const MAX_BODY_BYTES = 16 * 1024
const MIN_SECONDS_TO_SUBMIT = 2
const MAX_AGE_HOURS = 24
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 }
export const GHL_TIMEOUT_MS = 8000

/* ---------------------------------------------------------------------------
   Validation
   ------------------------------------------------------------------------- */

type MarketKey = 'st-louis' | 'san-diego' | 'las-vegas' | 'none'
const MARKETS: Record<string, { key: Exclude<MarketKey, 'none'>; label: string }> = {
  'st-louis-mo': { key: 'st-louis', label: 'St. Louis' },
  'san-diego-ca': { key: 'san-diego', label: 'San Diego' },
  'las-vegas-nv': { key: 'las-vegas', label: 'Las Vegas' },
}
const CONTACT_METHODS: Record<string, string> = { call: 'Call', text: 'Text', email: 'Email' }
const FORM_TYPES: Record<string, string> = {
  contact_request: 'contact',
  general_service: 'survey',
}

const STRING_LIMITS: Record<string, number> = {
  marketId: 40,
  issue: 80,
  followUp: 300,
  firstName: 60,
  lastName: 60,
  phone: 30,
  email: 120,
  zip: 10,
  contactMethod: 10,
  appointmentWindow: 80,
  message: 2000,
  sourcePath: 200,
  locationId: 60,
  serviceLocation: 100,
  propertyType: 40,
  utmSource: 100,
  utmMedium: 100,
  utmCampaign: 100,
  referrer: 200,
  smsConsentVersion: 40,
  formType: 40,
  spRef: 200,
  turnstileToken: 2100,
}
const BOOLEAN_FIELDS = ['smsNonMarketingConsent', 'smsMarketingConsent'] as const
const NUMBER_FIELDS = ['formOpenedAt'] as const
const ALLOWED_FIELDS = new Set<string>([...Object.keys(STRING_LIMITS), ...BOOLEAN_FIELDS, ...NUMBER_FIELDS])

export interface Lead {
  firstName: string
  lastName: string
  phone: string
  email: string
  contactMethod: string
  marketLabel: string
  marketKey: MarketKey
  formTag: string
  sourcePage: string
  smsNonMarketingConsent: boolean
  smsMarketingConsent: boolean
  smsConsentVersion: string
  /** Cloudflare Turnstile response token from the browser; checked by the handler, never stored. */
  turnstileToken: string
  details: { label: string; value: string }[]
  /** Human label of the service or issue chosen (empty when none). Written to the service_requested field. */
  serviceRequested: string
  /** The visitor's message (empty when none). Written to the inquiry_message field. */
  inquiryMessage: string
  /** Readable location: `ZIP 63101`, a city, or `City, ZIP 63101` (empty when none). */
  serviceLocationValue: string
  /** Property ZIP when a valid one was entered, for the standard postalCode property. */
  postalCode: string
  /** Readable appointment window label (empty when none or unknown). */
  appointmentWindowLabel: string
  utmSource: string
  utmMedium: string
  utmCampaign: string
  referrer: string
}

/** Plain text only: control characters and angle brackets removed, spaces collapsed. */
export function clean(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .replace(/[<>]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim()
}

function marketFromPath(path: string): string | undefined {
  const m = path.match(/(st-louis-mo|san-diego-ca|las-vegas-nv)/)
  return m?.[1]
}

export type Validated =
  | { kind: 'invalid' }
  | { kind: 'bot' }
  | { kind: 'retry' }
  | { kind: 'ok'; lead: Lead }

/** Checks the browser payload. Unknown fields, wrong types and over-long values are rejected. */
export function validateLead(input: unknown, nowMs: number): Validated {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) return { kind: 'invalid' }
  const body = input as Record<string, unknown>
  for (const key of Object.keys(body)) if (!ALLOWED_FIELDS.has(key)) return { kind: 'invalid' }

  const str: Record<string, string> = {}
  for (const [key, limit] of Object.entries(STRING_LIMITS)) {
    const v = body[key]
    if (v === undefined) {
      str[key] = ''
      continue
    }
    if (typeof v !== 'string' || v.length > limit) return { kind: 'invalid' }
    str[key] = v
  }
  for (const key of BOOLEAN_FIELDS) if (body[key] !== undefined && typeof body[key] !== 'boolean') return { kind: 'invalid' }
  const opened = body.formOpenedAt
  if (typeof opened !== 'number' || !Number.isFinite(opened)) return { kind: 'invalid' }

  // Spam. A filled honeypot is dropped quietly (the browser never sends one, so this is a direct post).
  // A submit faster than a person can type gets a retry reply, so a real visitor who was just quick
  // (autofill) loses nothing. The browser measures from the first interaction with the form.
  const elapsed = (nowMs - opened) / 1000
  if (str.spRef !== '') return { kind: 'bot' }
  if (elapsed < MIN_SECONDS_TO_SUBMIT) return { kind: 'retry' }
  if (elapsed > MAX_AGE_HOURS * 3600) return { kind: 'invalid' }

  // One name field may hold "Jane Smith": split on the first space so greetings use the first name.
  // A separate last name, when a form sends one, is kept as given.
  const typedFirst = clean(str.firstName)
  const typedLast = clean(str.lastName)
  const split = typedLast === '' ? splitName(typedFirst) : { firstName: typedFirst, lastName: typedLast }
  const firstName = split.firstName
  const lastName = split.lastName
  const phone = normalizePhone(str.phone)
  const email = clean(str.email)
  const method = CONTACT_METHODS[str.contactMethod]
  if (firstName === '' || phone === undefined || method === undefined) return { kind: 'invalid' }
  if (email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { kind: 'invalid' }
  if (str.zip !== '' && !/^\d{5}(-\d{4})?$/.test(str.zip)) return { kind: 'invalid' }
  const consentVersion = str.smsConsentVersion === '' ? SMS_CONSENT_VERSION : str.smsConsentVersion
  if (!KNOWN_CONSENT_VERSIONS.includes(consentVersion)) return { kind: 'invalid' }
  const formTag = FORM_TYPES[str.formType]
  if (formTag === undefined) return { kind: 'invalid' }

  const sourcePage = clean(str.sourcePath)
  if (!sourcePage.startsWith('/')) return { kind: 'invalid' }
  const marketId = MARKETS[str.marketId] !== undefined ? str.marketId : marketFromPath(sourcePage)
  const market = marketId === undefined ? undefined : MARKETS[marketId]

  const details = (
    [
      ['Additional information', clean(str.message)],
      ['Service requested', ISSUE_LABELS[str.issue] ?? clean(str.issue)],
      ['Follow-up answer', clean(str.followUp)],
      ['Service location', clean(str.serviceLocation)],
      ['Property type', clean(str.propertyType)],
      ['ZIP code', str.zip],
      ['Preferred appointment window', appointmentWindowLabel(str.appointmentWindow) || clean(str.appointmentWindow)],
    ] as const
  )
    .filter(([, v]) => v !== '')
    .map(([label, value]) => ({ label, value }))

  return {
    kind: 'ok',
    lead: {
      firstName,
      lastName,
      phone,
      email,
      contactMethod: method,
      marketLabel: market?.label ?? 'none',
      marketKey: market?.key ?? 'none',
      formTag,
      sourcePage,
      // Consent is true only when the box was checked. It is never inferred from Call or Text.
      smsNonMarketingConsent: body.smsNonMarketingConsent === true,
      smsMarketingConsent: body.smsMarketingConsent === true,
      smsConsentVersion: consentVersion,
      turnstileToken: str.turnstileToken,
      details,
      serviceRequested: ISSUE_LABELS[str.issue] ?? clean(str.issue),
      inquiryMessage: clean(str.message),
      serviceLocationValue: formatServiceLocation(clean(str.serviceLocation), str.zip),
      postalCode: str.zip,
      appointmentWindowLabel: appointmentWindowLabel(str.appointmentWindow),
      utmSource: clean(str.utmSource),
      utmMedium: clean(str.utmMedium),
      utmCampaign: clean(str.utmCampaign),
      referrer: clean(str.referrer),
    },
  }
}

/* ---------------------------------------------------------------------------
   GHL mapping
   ------------------------------------------------------------------------- */

export function customFieldValues(lead: Lead, receivedAtIso: string): { key: string; fieldValue: string }[] {
  // Consent: exact value `yes`, only for a checked box (shared helper, lib/forms/form-rules.ts).
  const values: Record<(typeof GHL_CUSTOM_FIELD_KEYS)[number], string> = {
    preferred_contact_method: lead.contactMethod,
    ...consentFieldValues(lead.smsNonMarketingConsent, lead.smsMarketingConsent, lead.smsConsentVersion, receivedAtIso),
    market: lead.marketLabel,
    source_page: lead.sourcePage,
    service_requested: lead.serviceRequested,
    inquiry_message: lead.inquiryMessage,
    service_location: lead.serviceLocationValue,
    preferred_appointment_window: lead.appointmentWindowLabel,
    utm_source: lead.utmSource,
    utm_medium: lead.utmMedium,
    utm_campaign: lead.utmCampaign,
    referrer: lead.referrer,
  }
  return GHL_CUSTOM_FIELD_KEYS.filter((k) => values[k] !== '' || ALWAYS_WRITTEN_KEYS.includes(k)).map((k) => ({
    key: k,
    fieldValue: values[k],
  }))
}

/** Tags are added, never overwritten. No marketing tag is ever added. */
export function leadTags(lead: Lead): string[] {
  const tags = ['website-lead', `form-${lead.formTag}`]
  if (lead.marketKey !== 'none') tags.push(`market-${lead.marketKey}`)
  return tags
}

function noteBody(lead: Lead, receivedAtIso: string): string {
  const lines = lead.details.map((d) => `${d.label}: ${d.value}`)
  lines.push(`Preferred contact: ${lead.contactMethod}`, `Source page: ${lead.sourcePage}`, `Market: ${lead.marketLabel}`)
  // The consent record is always repeated here, because GHL silently ignores a custom
  // field that does not exist, so the field alone is not proof it was saved.
  lines.push(
    `SMS non-marketing consent: ${lead.smsNonMarketingConsent ? 'yes' : 'no'}`,
    `SMS marketing consent: ${lead.smsMarketingConsent ? 'yes' : 'no'}`,
    `SMS consent version: ${lead.smsConsentVersion}`,
    `Received (UTC): ${receivedAtIso}`,
  )
  return `Website request\n${lines.join('\n')}`
}

/* ---------------------------------------------------------------------------
   Rate limiting (best effort, per isolate)
   ------------------------------------------------------------------------- */

export interface RateLimiter {
  allow(key: string, nowMs: number): boolean
}

/**
 * Sliding window per IP, kept in memory. Cloudflare may run several isolates, so
 * this limits bursts but is not a hard global cap. A Cloudflare rate limiting
 * rule or Turnstile (needs dashboard keys) is the follow-up.
 */
export function createRateLimiter(max = RATE_LIMIT.max, windowMs = RATE_LIMIT.windowMs): RateLimiter {
  const hits = new Map<string, number[]>()
  return {
    allow(key, nowMs) {
      const recent = (hits.get(key) ?? []).filter((t) => nowMs - t < windowMs)
      if (recent.length >= max) {
        hits.set(key, recent)
        return false
      }
      recent.push(nowMs)
      hits.set(key, recent)
      if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => nowMs - t >= windowMs)) hits.delete(k)
      return true
    },
  }
}
const sharedLimiter = createRateLimiter()

/* ---------------------------------------------------------------------------
   Handler
   ------------------------------------------------------------------------- */

export interface HandlerDeps {
  fetchImpl?: typeof fetch
  now?: () => number
  limiter?: RateLimiter
  requestId?: () => string
  log?: (line: string) => void
  /** Structured error lines (a lead that is missing a tag or note). Defaults to console.error. */
  logError?: (line: string) => void
}

function reply(ok: boolean, status: number): Response {
  return new Response(JSON.stringify({ ok }), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

/** Cloudflare siteverify. 'error' means the check itself could not be completed. */
export async function verifyTurnstile(
  fetchImpl: typeof fetch,
  url: string,
  secret: string,
  token: string,
  ip: string,
): Promise<'ok' | 'fail' | 'error'> {
  try {
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token, ...(ip !== 'unknown' && { remoteip: ip }) }),
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) return 'error'
    const json = (await res.json()) as { success?: unknown }
    return json.success === true ? 'ok' : 'fail'
  } catch {
    return 'error'
  }
}

function locationIdFor(env: LeadEnv, marketKey: MarketKey): string | undefined {
  // Per-market routing placeholder: see LEAD_ROUTING. Everything uses the default location today.
  void marketKey
  return env[LEAD_ROUTING.defaultLocationEnv]
}

export async function handleLead(request: Request, env: LeadEnv, deps: HandlerDeps = {}): Promise<Response> {
  const fetchImpl = deps.fetchImpl ?? fetch
  const nowMs = (deps.now ?? Date.now)()
  const id = (deps.requestId ?? (() => crypto.randomUUID()))()
  const log = deps.log ?? ((line: string) => console.log(line))
  const logError = deps.logError ?? ((line: string) => console.error(line))
  const done = (ok: boolean, status: number, step: string): Response => {
    log(JSON.stringify({ requestId: id, step, status }))
    return reply(ok, status)
  }

  // Same origin only.
  const origin = request.headers.get('Origin')
  if (origin === null || origin !== new URL(request.url).origin) return done(false, 403, 'origin')
  if (!(request.headers.get('Content-Type') ?? '').toLowerCase().startsWith('application/json')) {
    return done(false, 415, 'content-type')
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? request.headers.get('X-Forwarded-For') ?? 'unknown'
  if (!(deps.limiter ?? sharedLimiter).allow(ip, nowMs)) return done(false, 429, 'rate-limit')

  const text = await request.text()
  if (text.length > MAX_BODY_BYTES) return done(false, 413, 'too-large')
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    return done(false, 400, 'bad-json')
  }

  const result = validateLead(parsed, nowMs)
  if (result.kind === 'invalid') return done(false, 400, 'validation')
  // Bots get the same reply a person would, and nothing is sent anywhere.
  if (result.kind === 'bot') return done(true, 200, 'bot-dropped')
  if (result.kind === 'retry') {
    log(JSON.stringify({ requestId: id, step: 'too-fast', status: 429 }))
    return new Response(JSON.stringify({ ok: false, retry: true }), {
      status: 429,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    })
  }
  const lead = result.lead

  // Cloudflare Turnstile. Runs after the cheap spam checks so a retry reply never uses up the token.
  // Fails closed: with no secret configured the function refuses the lead instead of skipping the check.
  const turnstileSecret = env.TURNSTILE_SECRET_KEY
  if (!turnstileSecret) return done(false, 500, 'not-configured')
  if (lead.turnstileToken === '') return done(false, 403, 'turnstile-missing')
  const verdict = await verifyTurnstile(
    fetchImpl,
    env.TURNSTILE_VERIFY_URL ?? TURNSTILE_VERIFY_URL,
    turnstileSecret,
    lead.turnstileToken,
    ip,
  )
  if (verdict === 'fail') return done(false, 403, 'turnstile-failed')
  if (verdict === 'error') return done(false, 502, 'turnstile-error')

  const token = env.GHL_PRIVATE_INTEGRATION_TOKEN
  const locationId = locationIdFor(env, lead.marketKey)
  if (!token || !locationId) return done(false, 500, 'not-configured')

  const base = env.GHL_API_BASE ?? GHL_BASE
  const headers = {
    Authorization: `Bearer ${token}`,
    Version: GHL_VERSION,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  }
  const call = async (path: string, payload: unknown, method: 'POST' | 'DELETE' = 'POST'): Promise<{ status: number; json?: unknown }> => {
    try {
      const res = await fetchImpl(`${base}${path}`, {
        method,
        headers,
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(GHL_TIMEOUT_MS),
      })
      let json: unknown
      try {
        json = await res.json()
      } catch {
        json = undefined
      }
      return { status: res.status, json }
    } catch {
      return { status: 0 }
    }
  }

  const receivedAtIso = new Date(nowMs).toISOString()
  const contact: Record<string, unknown> = {
    locationId,
    firstName: lead.firstName,
    phone: lead.phone,
    source: 'The Sewer Pros website',
  }
  if (lead.lastName !== '') contact.lastName = lead.lastName
  if (lead.email !== '') contact.email = lead.email
  // Standard postalCode, only for a validated ZIP.
  if (lead.postalCode !== '') contact.postalCode = lead.postalCode

  let upsert = await call('/contacts/upsert', { ...contact, customFields: customFieldValues(lead, receivedAtIso) })
  log(JSON.stringify({ requestId: id, step: 'ghl-upsert', status: upsert.status }))
  if (upsert.status >= 400 && upsert.status < 500 && ![401, 403, 429].includes(upsert.status)) {
    // Most likely a custom field that does not exist yet in GHL. Save the contact without
    // the custom fields and keep the consent record in the note instead.
    upsert = await call('/contacts/upsert', contact)
    log(JSON.stringify({ requestId: id, step: 'ghl-upsert-retry', status: upsert.status }))
  }
  const contactId =
    typeof upsert.json === 'object' && upsert.json !== null
      ? ((upsert.json as { contact?: { id?: unknown } }).contact?.id as string | undefined)
      : undefined
  if (upsert.status < 200 || upsert.status >= 300 || typeof contactId !== 'string' || contactId === '') {
    return done(false, 502, 'ghl-failed')
  }

  // Order matters: the custom fields (upsert above) and the note are saved first, so the workflow
  // that starts when the market tag is added already sees this submission's data.
  const contactPath = `/contacts/${encodeURIComponent(contactId)}`
  const ok2xx = (status: number) => status >= 200 && status < 300
  const isNewContact = (upsert.json as { new?: unknown } | undefined)?.new === true

  // Note and tag calls are retried once. A failure after that is never silent: it is logged as a
  // structured error line (request id, step, status, no personal data) that can be searched in the
  // Pages Functions logs by `"level":"error"` or the `lead-incomplete` marker, and a note is left
  // on the contact so a person opening it in GHL can see the tags are missing. The visitor still
  // sees success because the contact and its custom fields were saved.
  const withRetry = async (path: string, payload: unknown) => {
    const first = await call(path, payload)
    return ok2xx(first.status) ? first : call(path, payload)
  }
  const problems: string[] = []

  const note = await withRetry(`${contactPath}/notes`, { body: noteBody(lead, receivedAtIso) })
  log(JSON.stringify({ requestId: id, step: 'ghl-note', status: note.status }))
  if (!ok2xx(note.status)) {
    problems.push('note')
    logError(JSON.stringify({ level: 'error', marker: 'lead-incomplete', requestId: id, step: 'ghl-note-failed', status: note.status }))
  }

  // A returning contact still has the market tag, and GHL fires "Tag added" only when a tag is
  // newly added. Remove it first so every submission fires the market notification workflow.
  // A failed remove is logged and the add still runs. Only the market tag is removed (never
  // website-lead or form-*), so `form-contact` is only ever ADDED: re-adding a tag the contact
  // already has does not fire a tag-added trigger again, so a repeat inquiry never sends a second
  // customer acknowledgement. That is intended.
  if (lead.marketKey !== 'none') {
    const removed = await call(`${contactPath}/tags`, { tags: [`market-${lead.marketKey}`] }, 'DELETE')
    log(JSON.stringify({ requestId: id, step: 'ghl-tag-remove', status: removed.status }))
  }
  let tags = await withRetry(`${contactPath}/tags`, { tags: leadTags(lead) })
  log(JSON.stringify({ requestId: id, step: 'ghl-tags', status: tags.status }))
  if (!ok2xx(tags.status) && isNewContact) {
    // Fallback for a brand-new contact only: it has no other tags, so the upsert `tags` field
    // (which replaces tags) cannot remove anything.
    const viaUpsert = await call('/contacts/upsert', { ...contact, tags: leadTags(lead) })
    log(JSON.stringify({ requestId: id, step: 'ghl-tags-upsert-fallback', status: viaUpsert.status }))
    if (ok2xx(viaUpsert.status)) tags = viaUpsert
  }
  if (!ok2xx(tags.status)) {
    problems.push('tags')
    logError(JSON.stringify({ level: 'error', marker: 'lead-incomplete', requestId: id, step: 'ghl-tags-failed', status: tags.status }))
  }

  if (problems.length > 0) {
    const flag = await call(`${contactPath}/notes`, {
      body: `ATTENTION: this website request is incomplete in GHL (${problems.join(' and ')} could not be saved after a retry). Expected tags: ${leadTags(lead).join(', ')}. Add them by hand so the notifications and acknowledgements run. Request id: ${id}`,
    })
    log(JSON.stringify({ requestId: id, step: 'ghl-incomplete-note', status: flag.status }))
  }

  return done(true, 200, problems.length > 0 ? 'ok-incomplete' : 'ok')
}
