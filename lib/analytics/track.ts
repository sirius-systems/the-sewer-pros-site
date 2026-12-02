/**
 * Analytics transport.
 *
 * Authority: docs/19-analytics-measurement.md §6, §15-19, §101, §135, §141
 *            CLAUDE.md §59
 *
 * Every event goes through `track()`, which scrubs PII, drops unknown
 * parameters, and no-ops when analytics is not configured.
 *
 * ---------------------------------------------------------------------------
 * CONVERSION INTEGRITY IS ENFORCED BY THE API SHAPE (19 §15, CLAUDE.md §59)
 * ---------------------------------------------------------------------------
 * "A successful lead-form submission should trigger only when the
 * submission has actually been accepted. Do not fire the lead event
 * merely because the submit button was clicked, validation began, the
 * request failed, or a loading state started."
 *
 * A generic `track('generate_lead')` makes that rule easy to break from
 * a click handler. So the lead events are emitted only by
 * `trackLeadGenerated()` (customer forms) and `trackCareersApplication()`
 * (careers), which are named for the outcome rather than the interaction
 * and documented accordingly. `form_submit` is retired (2026-12-01).
 *
 * The same reasoning keeps `phone_lead` out of the vocabulary entirely
 * (19 §19, PENDING-009).
 */

import type {
  AnalyticsContext,
  AnalyticsEvent,
  CtaLocation,
  CustomerFormType,
  ErrorType,
  FormType,
  LeadType,
} from './events'
import type { MarketId } from '@/types'
import { isAnalyticsHost } from './host'
import { scrubAndReport } from './pii'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Defines `window.gtag` and queues the standard start-up commands (js, set, config) once.
 *
 * gtag.js reads the queue when it loads, so events sent before the library arrives are not lost.
 * That matters for the first page_view: PageViewTracker fires on mount, before the afterInteractive
 * script has loaded. Privacy posture (owner decision pending): Google Signals and ad personalization
 * off, `send_page_view: false` because PageViewTracker sends page views itself.
 */
export function ensureGtag(id: string): void {
  if (typeof window.gtag === 'function') return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag.js requires the `arguments` object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false })
  window.gtag('config', id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })
}

/** The GA4 measurement id, or undefined when analytics is not configured. */
export function measurementId(): string | undefined {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  return id !== undefined && id.trim() !== '' ? id.trim() : undefined
}

/** True when analytics is configured for this build. */
export function isAnalyticsEnabled(): boolean {
  return measurementId() !== undefined
}

/**
 * Sends an event.
 *
 * No-ops silently when analytics is unconfigured or `gtag` has not
 * loaded — the site must work without measurement, and a missing
 * script must never break an interaction (19 §135).
 */
export function track(event: AnalyticsEvent, context: AnalyticsContext = {}): void {
  if (typeof window === 'undefined') return
  if (!isAnalyticsEnabled()) return
  // Production host only: a preview or local build never sends, whatever the build variable says.
  if (!isAnalyticsHost(window.location.hostname)) return

  const params = scrubAndReport(event, context as Record<string, unknown>)

  ensureGtag(measurementId()!)
  window.gtag!('event', event, params)
}

/* ==========================================================================
   Named events where the rule matters
   ========================================================================== */

/**
 * A customer lead: the form was ACCEPTED by the Pages Function (`generate_lead`).
 *
 * ⚠ Call this only after the function returned success. Not on click, not on validation, not on
 * a pending request, and never in a `catch` or `finally` block: 19 §15 and CLAUDE.md §59 treat all
 * of those as inflated conversions. If you are unsure the submission succeeded, do not call this.
 *
 * Customer forms only. A careers application has its own event and is never a lead. `lead_type`
 * and `market_id` are required so the event is reportable. Callers guard against a second call for
 * the same submission (a ref set on first send).
 */
export function trackLeadGenerated(
  formType: CustomerFormType,
  context: Omit<AnalyticsContext, 'form_type' | 'lead_type' | 'market_id'> & {
    lead_type: Exclude<LeadType, 'careers'>
    market_id: MarketId
  },
): void {
  if ((formType as FormType) === 'careers') return
  track('generate_lead', { ...context, form_type: formType })
}

/**
 * A careers application accepted by the function (`careers_application`). Never counts as a lead.
 * Same rule as `trackLeadGenerated`: only after success.
 */
export function trackCareersApplication(context: { market_id: MarketId } & Omit<AnalyticsContext, 'form_type' | 'lead_type' | 'market_id'>): void {
  track('careers_application', { ...context, form_type: 'careers', lead_type: 'careers' })
}

/** A form that failed validation or was rejected (19 §17). `error_type` is an enum, never message text. */
export function trackFormError(
  formType: FormType,
  errorType: ErrorType,
  context: Omit<AnalyticsContext, 'form_type' | 'error_type'> = {},
): void {
  track('form_error', { ...context, form_type: formType, error_type: errorType })
}

/**
 * Meaningful interaction with a form (19 §16).
 *
 * ⚠ Not on render. "Do not fire the event simply because the form
 * became visible on screen" — that is `form_view`.
 */
export function trackFormStart(
  formType: FormType,
  context: Omit<AnalyticsContext, 'form_type'> = {},
): void {
  track('form_start', { ...context, form_type: formType })
}

/**
 * A click on a `tel:` link.
 *
 * ⚠ This is call INTENT, not a completed call (19 §18-19). It must not
 * be reported as a phone lead. A connected or qualified call needs
 * call-tracking data, which is PENDING-009.
 */
export function trackPhoneClick(
  ctaLocation: CtaLocation,
  context: Omit<AnalyticsContext, 'cta_location'> = {},
): void {
  track('phone_click', { ...context, cta_location: ctaLocation })
}

/** A click on a `mailto:` link. The address is never sent. */
export function trackEmailClick(
  ctaLocation: CtaLocation,
  context: Omit<AnalyticsContext, 'cta_location'> = {},
): void {
  track('email_click', { ...context, cta_location: ctaLocation })
}

/** A click on a primary or secondary CTA (19 §31-33). */
export function trackCtaClick(
  ctaLocation: CtaLocation,
  context: Omit<AnalyticsContext, 'cta_location'> = {},
): void {
  track('cta_click', { ...context, cta_location: ctaLocation })
}

/**
 * A page view.
 *
 * Called on initial load and on client-side route changes (19 §134) —
 * App Router navigation does not reload the document, so without this
 * every session would report a single page view.
 */
export function trackPageView(context: AnalyticsContext): void {
  track('page_view', context)
}
