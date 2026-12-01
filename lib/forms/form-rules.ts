/**
 * Small rules shared by the browser forms and the Pages Functions, so the two sides
 * cannot drift apart. Pure functions and constants only: no imports, no environment.
 */

/** E.164 for US numbers; other numbers must already start with + and have 8 to 15 digits. */
export function normalizePhone(raw: string): string | undefined {
  const digits = raw.replace(/\D/g, '')
  if (raw.trim().startsWith('+')) return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : undefined
  if (digits.length === 10) return `+1${digits}`
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`
  return undefined
}

/** Inline error the forms show when the server would refuse the number. */
export const PHONE_ERROR = 'Enter a 10-digit phone number with area code, for example (314) 555-0123.'

/** True when the server would accept this phone number. The forms use this, not a digit count. */
export function isValidPhone(raw: string): boolean {
  return normalizePhone(raw) !== undefined
}

/**
 * The optional appointment window on the contact form. The `value` is what the form sends;
 * the `label` is what the form shows and what GHL stores in `preferred_appointment_window`.
 */
export const APPOINTMENT_WINDOWS = [
  { value: 'earliest', label: 'Earliest available' },
  { value: 'weekday-morning', label: 'Weekday morning' },
  { value: 'weekday-afternoon', label: 'Weekday afternoon' },
  { value: 'flexible', label: 'Flexible' },
] as const

/** Readable label for a window value; an unknown value gives an empty string. */
export function appointmentWindowLabel(value: string): string {
  return APPOINTMENT_WINDOWS.find((w) => w.value === value)?.label ?? ''
}

/** Splits on the first space: "Jane Ann Smith" gives first "Jane", last "Ann Smith". One word stays the first name. */
export function splitName(full: string): { firstName: string; lastName: string } {
  const text = full.trim()
  const space = text.indexOf(' ')
  if (space === -1) return { firstName: text, lastName: '' }
  return { firstName: text.slice(0, space), lastName: text.slice(space + 1).trim() }
}

/** `ZIP 63101` for a ZIP, the city for a city, both as `Escondido, ZIP 92025`, and empty for neither. */
export function formatServiceLocation(city: string, zip: string): string {
  return [city, zip === '' ? '' : `ZIP ${zip}`].filter((v) => v !== '').join(', ')
}

/**
 * SMS consent as GHL custom field values, used by BOTH functions so the rule exists once.
 *
 * A consent field is written ONLY for a box that was checked, and then with the exact value `yes`.
 * An unchecked box yields '' (the caller leaves the field out of the request), so a later
 * submission without boxes can never overwrite a stored `yes`. The version and the timestamp
 * are written only when at least one box is checked. The GHL SMS workflow condition
 * "is not empty" is therefore a real consent gate.
 */
export function consentFieldValues(
  nonMarketing: boolean,
  marketing: boolean,
  version: string,
  receivedAtIso: string,
): Record<'sms_nonmarketing_consent' | 'sms_marketing_consent' | 'sms_consent_version' | 'sms_consent_timestamp', string> {
  const any = nonMarketing || marketing
  return {
    sms_nonmarketing_consent: nonMarketing ? 'yes' : '',
    sms_marketing_consent: marketing ? 'yes' : '',
    sms_consent_version: any ? version : '',
    sms_consent_timestamp: any ? receivedAtIso : '',
  }
}
