/**
 * First-touch attribution for the lead forms: UTM source, medium and campaign, and the external
 * referrer. Captured once per browser session on the first page view (so it survives navigation
 * to the contact page) and sent with the lead. Only short, plain values are kept: anything that
 * looks like an email address or a phone number is dropped, query strings are never kept on the
 * referrer, and nothing here goes to analytics.
 */
const KEY = 'sp-attribution'

export interface Attribution {
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  referrer?: string
}

function plain(value: string | null, max = 100): string | undefined {
  if (value === null) return undefined
  const text = value.replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)
  if (text === '' || /@/.test(text) || /\d{7,}/.test(text.replace(/[\s().-]/g, ''))) return undefined
  return text
}

/** Call once on page load. Keeps the first value seen in this session. */
export function captureAttribution(): void {
  try {
    if (window.sessionStorage.getItem(KEY) !== null) return
    const params = new URLSearchParams(window.location.search)
    const found: Attribution = {
      utmSource: plain(params.get('utm_source')),
      utmMedium: plain(params.get('utm_medium')),
      utmCampaign: plain(params.get('utm_campaign')),
    }
    if (document.referrer !== '') {
      const ref = new URL(document.referrer)
      // External referrers only, host and path (no query string, no fragment).
      if (ref.origin !== window.location.origin) found.referrer = plain(`${ref.origin}${ref.pathname}`, 200)
    }
    window.sessionStorage.setItem(KEY, JSON.stringify(found))
  } catch {
    // Storage or URL parsing unavailable: attribution is simply skipped.
  }
}

/** The captured values with empty ones left out, ready to spread into a lead payload. */
export function readAttribution(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(KEY)
    if (raw === null) return {}
    const parsed = JSON.parse(raw) as Attribution
    const out: Attribution = {}
    for (const k of ['utmSource', 'utmMedium', 'utmCampaign', 'referrer'] as const) {
      const v = parsed[k]
      if (typeof v === 'string' && v !== '') out[k] = v
    }
    return out
  } catch {
    return {}
  }
}
