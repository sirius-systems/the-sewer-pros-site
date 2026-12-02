'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Field, RadioGroup, TextInput, Textarea } from '@/components/ui'
import { marketOperatingDetail } from '@/data/markets/markets'
import { SURVEY_LOCATION_GROUPS, findSurveyLocation } from '@/lib/forms/survey-locations'
import { stampFirstInteraction, submitLead } from '@/lib/forms/submit-lead'
import { readAttribution } from '@/lib/forms/attribution'
import { PHONE_ERROR, isValidPhone } from '@/lib/forms/form-rules'
import { useTurnstile } from '@/lib/forms/turnstile'
import { SMS_CONSENT_VERSION } from '@/lib/forms/sms-consent'
import { SmsConsent } from './SmsConsent'
import type { ServiceId } from '@/types'

/**
 * Pill-survey lead form: four short steps, one question each. The same form
 * runs on every location, service + location and service page.
 *
 *   1. What do you need?    The nine residential services as pills (3x3).
 *                           "Not sure? Tell us what's happening" moves on.
 *   2. Service location?    The built locations by market, plus an "other area"
 *                           pill per market. A location page pre-selects its own.
 *   3. Type of property?    Optional pills (home, rental or multifamily).
 *   4. How do we reach you? Full name, phone, optional email, preferred method,
 *                           optional note. Submit.
 *
 * The market comes from the chosen service location. The service location is
 * sent to the CRM as `locationId` (a registry id or `other-<market>`) and
 * `serviceLocation` (its label), with `marketId` and the page path.
 *
 * ⚠ SUBMISSION IS HONEST (CLAUDE.md §24). `submitLead()` reports
 * `not-configured` until PENDING-018 is closed, and this then shows the
 * market's own number instead of a confirmation. The visitor goes to
 * `/contact/thank-you/` ONLY after the endpoint accepted the request, and
 * the conversion event fires only then (19 §15).
 *
 * ⚠ ANALYTICS SEND IDS ONLY: market, service and location ids. Never a
 * name, phone, message or property type (19 §17).
 *
 * ⚠ TODO(legal): the "Text" option needs TCPA consent copy (PENDING-019).
 *
 * Pills are real radio inputs: arrow keys move between them, Space selects,
 * and the focus ring is visible.
 */

const FORM_TYPE = 'general_service' as const
const RETRY_NOTICE = 'That was quick, please press Send again.'
const CHECK_PENDING_NOTICE = 'Please complete the security check above, then press Send again.'

/** Labels are shorthand; values are canonical registry ids. */
const SERVICE_PILLS: readonly { value: ServiceId; label: string }[] = [
  { value: 'svc-sewer-camera-inspection', label: 'Sewer Camera Inspection' },
  { value: 'svc-sewer-cleaning', label: 'Sewer Cleaning' },
  { value: 'svc-hydro-jetting', label: 'Hydro Jetting' },
  { value: 'svc-sewer-cleaning-camera-inspection', label: 'Cleaning & Camera Inspection' },
  { value: 'svc-sewer-line-locating', label: 'Sewer Line Locating' },
  { value: 'svc-drain-cleaning', label: 'Drain Cleaning' },
  { value: 'svc-pre-purchase-sewer-inspection', label: 'Pre-Purchase Inspection' },
  { value: 'svc-recurring-sewer-backup-diagnosis', label: 'Recurring Backup Diagnosis' },
  { value: 'svc-preventative-sewer-maintenance', label: 'Preventative Maintenance' },
]

const PROPERTY_PILLS = [
  { value: 'home', label: 'Home' },
  { value: 'rental-multifamily', label: 'Rental or multifamily' },
] as const

const CONTACT_METHOD_OPTIONS = [
  { value: 'call', label: 'Call' },
  { value: 'text', label: 'Text' },
  { value: 'email', label: 'Email' },
] as const

const PILL =
  'flex min-h-12 items-center justify-center rounded-md border border-border bg-background px-3 py-2 text-center text-sm font-medium text-foreground transition-colors ' +
  'cursor-pointer hover:bg-surface-muted ' +
  'peer-checked:border-accent-secondary peer-checked:bg-accent-secondary peer-checked:text-accent-secondary-foreground ' +
  'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-secondary'

export interface SurveyLeadFormProps {
  /**
   * The page's own location (`loc-...`), shown pre-selected on the "Service
   * location?" step. A page with no location of its own (a core service page)
   * omits it and the visitor chooses.
   */
  locationId?: string
  /** The page's own service, shown pre-selected on step 1. */
  defaultServiceId?: ServiceId
  idPrefix?: string
  title?: string
  intro?: string
  /** Id of the form's `<h2>`, for pages that scroll to it. */
  headingId?: string
}

/** 0 is the "Service location?" step, present only when the page has no market. */
type Step = 0 | 1 | 2 | 3

export function SurveyLeadForm({
  locationId: pageLocationId,
  defaultServiceId,
  idPrefix = 'survey',
  title = 'Request service',
  intro,
  headingId,
}: SurveyLeadFormProps) {
  const router = useRouter()
  const [step, setStep] = useState<Step>(1)
  const [location, setLocation] = useState(pageLocationId ?? '')
  const selectedLocation = findSurveyLocation(location)
  const marketId = selectedLocation?.marketId
  // Fixed order: service, service location, property, contact.
  const order: readonly Step[] = [1, 0, 2, 3]
  const totalSteps = order.length
  const shownStep = order.indexOf(step) + 1
  const afterService: Step = 0
  const [service, setService] = useState<ServiceId | ''>(defaultServiceId ?? '')
  const [unsure, setUnsure] = useState(false)
  const [property, setProperty] = useState('')
  const [pending, setPending] = useState(false)
  const [notice, setNotice] = useState<string | undefined>()
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({})
  const started = useRef(false)
  // One generate_lead per submission.
  const leadSent = useRef(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  // When the visitor first touched the form (not page load); the server asks for a retry on a submit
  // that comes faster than a person can type.
  const openedAt = useRef(0)
  const { container: turnstileRef, start: startTurnstile, getToken: getTurnstileToken, reset: resetTurnstile } = useTurnstile()
  function markInteraction() {
    stampFirstInteraction(openedAt)
    startTurnstile()
  }

  // Registry locations only; the "other area" pills have no registry id.
  const analyticsLocationId = location.startsWith('loc-') ? location : undefined
  const phoneLabel =
    marketId === undefined ? 'us' : (marketOperatingDetail[marketId]?.phone ?? 'us')
  const id = (name: string) => `${idPrefix}-${name}`

  // A service card's booking link (`data-preselect-service`, see
  // `PreselectServiceListener`) chooses the service and moves to step 2.
  // "other" is the card for "Not sure".
  useEffect(() => {
    function onPreselect(event: Event) {
      const value = (event as CustomEvent<string>).detail
      if (value === 'other') {
        setUnsure(true)
        setService('')
      } else if (SERVICE_PILLS.some((pill) => pill.value === value)) {
        setUnsure(false)
        setService(value as ServiceId)
      } else return
      setStep(location === '' ? 0 : 2)
    }
    document.addEventListener('sp:preselect-service', onPreselect)
    return () => document.removeEventListener('sp:preselect-service', onPreselect)
  }, [location])

  function start() {
    if (started.current) return
    started.current = true
    void import('@/lib/analytics').then((m) =>
      m.trackFormStart(FORM_TYPE, {
        ...(marketId !== undefined && { market_id: marketId }),
        ...(analyticsLocationId !== undefined && { location_id: analyticsLocationId }),
      }),
    )
  }

  function go(next: Step) {
    setStep(next)
    // Move focus to the new question so keyboard and screen-reader users follow.
    requestAnimationFrame(() => headingRef.current?.focus())
  }

  function chooseService(value: ServiceId) {
    start()
    setService(value)
    setUnsure(false)
    // A page that pre-selects its own service waits for "Next"; otherwise a tap advances.
    if (defaultServiceId === undefined) go(afterService)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice(undefined)
    if (marketId === undefined) {
      go(0)
      return
    }
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()

    // Honeypot: a real visitor never sees or fills this field. Show the same notice as a failed send,
    // send nothing, and do not go to the thank-you page.
    if (value('sp_ref') !== '') {
      setNotice(sendFailedNotice())
      return
    }

    const next: typeof errors = {}
    if (value('name') === '') next.name = 'Enter your full name.'
    if (!isValidPhone(value('phone'))) {
      next.phone = PHONE_ERROR
    }
    if (value('email') !== '' && !/^\S+@\S+\.\S+$/.test(value('email'))) {
      next.email = 'Enter a valid email address or leave it blank.'
    } else if (value('contactMethod') === 'email' && value('email') === '') {
      next.email = 'Enter your email address, or choose another contact method.'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) {
      void import('@/lib/analytics').then((m) =>
        m.trackFormError(FORM_TYPE, 'validation', { market_id: marketId }),
      )
      document.getElementById(id(Object.keys(next)[0]!))?.focus()
      return
    }

    markInteraction()
    // The Cloudflare check runs in the background after the first interaction. No token yet: ask for another press.
    setPending(true)
    const check = await getTurnstileToken()
    if (check.token === '') {
      setPending(false)
      if (!check.pending) void import('@/lib/analytics').then((m) => m.trackFormError(FORM_TYPE, 'turnstile', { market_id: marketId }))
      setNotice(check.pending ? CHECK_PENDING_NOTICE : sendFailedNotice())
      return
    }
    const result = await submitLead({
      marketId,
      issue: unsure || service === '' ? 'not-sure' : service,
      followUp: '',
      firstName: value('name').split(/\s+/)[0] ?? '',
      lastName: value('name').split(/\s+/).slice(1).join(' '),
      phone: value('phone'),
      email: value('email'),
      zip: '',
      contactMethod: value('contactMethod'),
      appointmentWindow: '',
      message: value('message'),
      sourcePath: window.location.pathname,
      locationId: location,
      serviceLocation: selectedLocation?.label ?? '',
      ...(property !== '' && { propertyType: property }),
      smsNonMarketingConsent: data.get('smsNonMarketingConsent') === 'on',
      smsMarketingConsent: data.get('smsMarketingConsent') === 'on',
      smsConsentVersion: SMS_CONSENT_VERSION,
      formType: FORM_TYPE,
      spRef: value('sp_ref'),
      turnstileToken: check.token,
      formOpenedAt: openedAt.current,
      ...readAttribution(),
    })
    if (!result.ok && result.reason !== 'retry') resetTurnstile()
    if (result.ok) resetTurnstile()
    setPending(false)

    if (result.ok) {
      if (!leadSent.current) {
        leadSent.current = true
        const knownService = service !== '' && !unsure ? service : undefined
        void import('@/lib/analytics').then((m) =>
          m.trackLeadGenerated(FORM_TYPE, {
            market_id: marketId,
            lead_type: m.deriveLeadType({ ...(knownService !== undefined && { serviceId: knownService }) }),
            ...(knownService !== undefined && { service_id: knownService }),
            ...(analyticsLocationId !== undefined && { location_id: analyticsLocationId }),
          }),
        )
      }
      router.push(`/contact/thank-you/?market=${marketId}`)
      return
    }

    if (result.reason !== 'retry') {
      void import('@/lib/analytics').then((m) => m.trackFormError(FORM_TYPE, result.reason === 'network' ? 'network' : 'rejected', { market_id: marketId }))
    }
    setNotice(result.reason === 'retry' ? RETRY_NOTICE : sendFailedNotice())
  }

  function sendFailedNotice() {
    return `We could not send your request. Please try again, or call ${phoneLabel}.`
  }

  const question =
    step === 0
      ? 'Service location?'
      : step === 1
        ? 'What do you need?'
        : step === 2
          ? 'What type of property is it?'
          : 'How can we reach you?'

  return (
    <div>
      <h2 id={headingId} className="text-h3 font-semibold tracking-tight">
        {title}
      </h2>
      {intro !== undefined && <p className="mt-2 text-body text-muted-foreground">{intro}</p>}
      <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
        Step {shownStep} of {totalSteps}
      </p>
      <div className="mt-2 flex gap-1.5" aria-hidden="true">
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((n) => (
          <span
            key={n}
            className={`h-1 flex-1 rounded-full ${n <= shownStep ? 'bg-accent-secondary' : 'bg-border'}`}
          />
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        onInput={() => {
          markInteraction()
          start()
        }}
        onPointerDownCapture={markInteraction}
        onKeyDownCapture={markInteraction}
        className="mt-5"
      >
        <h3 ref={headingRef} tabIndex={-1} className="text-lg font-semibold outline-none">
          {question}
        </h3>

        {step === 0 && (
          <div className="mt-4">
            <fieldset>
              <legend className="sr-only">Service location</legend>
              <div className="space-y-4">
                {SURVEY_LOCATION_GROUPS.map((group) => (
                  <div
                    key={group.marketId}
                    role="group"
                    aria-labelledby={id(`group-${group.marketId}`)}
                  >
                    <p
                      id={id(`group-${group.marketId}`)}
                      className="text-caption font-semibold tracking-wide text-muted-foreground uppercase"
                    >
                      {group.label}
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {group.locations.map((option) => (
                        <div key={option.id}>
                          <input
                            type="radio"
                            name="serviceLocation"
                            id={id(`location-${option.id}`)}
                            value={option.id}
                            checked={location === option.id}
                            onChange={() => {
                              start()
                              setLocation(option.id)
                              // A page that pre-selects its own location waits for "Next".
                              if (pageLocationId === undefined) go(2)
                            }}
                            onClick={() => {
                              if (location === option.id && pageLocationId === undefined) go(2)
                            }}
                            className="peer sr-only"
                          />
                          <label htmlFor={id(`location-${option.id}`)} className={`${PILL} h-full`}>
                            {option.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                onClick={() => go(1)}
              >
                Back
              </button>
              {pageLocationId !== undefined && location !== '' && (
                <Button type="button" onClick={() => go(2)}>
                  Next
                </Button>
              )}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="mt-4">
            <fieldset>
              <legend className="sr-only">Service needed</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {SERVICE_PILLS.map((pill) => (
                  <div key={pill.value}>
                    <input
                      type="radio"
                      name="service"
                      id={id(`service-${pill.value}`)}
                      value={pill.value}
                      checked={service === pill.value && !unsure}
                      onChange={() => chooseService(pill.value)}
                      // A pre-selected pill does not fire onChange when tapped, so advance on click too.
                      onClick={() => {
                        if (service === pill.value && defaultServiceId === undefined)
                          go(afterService)
                      }}
                      className="peer sr-only"
                    />
                    <label htmlFor={id(`service-${pill.value}`)} className={`${PILL} h-full`}>
                      {pill.label}
                    </label>
                  </div>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                className="text-sm text-accent-secondary underline underline-offset-4 hover:text-foreground"
                onClick={() => {
                  start()
                  setUnsure(true)
                  setService('')
                  go(afterService)
                }}
              >
                Not sure? Tell us what&apos;s happening
              </button>
              {defaultServiceId !== undefined && service !== '' && (
                <Button type="button" onClick={() => go(afterService)}>
                  Next
                </Button>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-4">
            <fieldset>
              <legend className="sr-only">Type of property</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {PROPERTY_PILLS.map((pill) => (
                  <div key={pill.value}>
                    <input
                      type="radio"
                      name="propertyType"
                      id={id(`property-${pill.value}`)}
                      value={pill.value}
                      checked={property === pill.value}
                      onChange={() => {
                        setProperty(pill.value)
                        go(3)
                      }}
                      onClick={() => {
                        if (property === pill.value) go(3)
                      }}
                      className="peer sr-only"
                    />
                    <label htmlFor={id(`property-${pill.value}`)} className={`${PILL} h-full`}>
                      {pill.label}
                    </label>
                  </div>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                onClick={() => go(0)}
              >
                Back
              </button>
              <button
                type="button"
                className="text-sm text-accent-secondary underline underline-offset-4 hover:text-foreground"
                onClick={() => go(3)}
              >
                Skip
              </button>
            </div>
          </div>
        )}

        {/* Step 3 stays mounted once reached so typed values survive a Back. */}
        <div hidden={step !== 3} className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field htmlFor={id('name')} label="Full name (required)" required>
            <TextInput
              id={id('name')}
              name="name"
              type="text"
              autoComplete="name"
              required
              aria-required
              aria-invalid={errors.name !== undefined}
              aria-describedby={errors.name !== undefined ? id('name-error') : undefined}
            />
            {errors.name !== undefined && (
              <p id={id('name-error')} className="mt-1.5 text-caption font-medium text-error">
                {errors.name}
              </p>
            )}
          </Field>
          <Field htmlFor={id('phone')} label="Phone (required)" required>
            <TextInput
              id={id('phone')}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              aria-required
              aria-invalid={errors.phone !== undefined}
              aria-describedby={errors.phone !== undefined ? id('phone-error') : undefined}
            />
            {errors.phone !== undefined && (
              <p id={id('phone-error')} className="mt-1.5 text-caption font-medium text-error">
                {errors.phone}
              </p>
            )}
          </Field>
          <Field htmlFor={id('email')} label="Email">
            <TextInput
              id={id('email')}
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={errors.email !== undefined}
              aria-describedby={errors.email !== undefined ? id('email-error') : undefined}
            />
            {errors.email !== undefined && (
              <p id={id('email-error')} className="mt-1.5 text-caption font-medium text-error">
                {errors.email}
              </p>
            )}
          </Field>
          {/*
            TODO(legal): the "Text" option needs TCPA consent copy from the
            business (PENDING-019). It is deliberately not drafted here.
          */}
          <RadioGroup
            name="contactMethod"
            idPrefix={id('contact-method')}
            legend="Preferred method of contact (required)"
            options={CONTACT_METHOD_OPTIONS}
            required
          />
          <Field
            htmlFor={id('message')}
            label={unsure ? 'What is happening?' : 'Anything we should know?'}
            className="sm:col-span-2"
          >
            <Textarea id={id('message')} name="message" rows={3} />
          </Field>
          <SmsConsent idPrefix={id('sms')} className="sm:col-span-2" />
          {/* Honeypot. Off-screen (not display:none, which some bots skip), hidden from assistive technology,
              and given a neutral name so browsers and password managers do not autofill it. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor={id('sp-ref')}>Reference code</label>
            <input
              id={id('sp-ref')}
              type="text"
              name="sp_ref"
              tabIndex={-1}
              autoComplete="off"
              data-lpignore="true"
              data-1p-ignore="true"
            />
          </div>
          <div ref={turnstileRef} className="sm:col-span-2" />
          {/* Submit centred; Back sits below it. */}
          <div className="flex flex-col items-center gap-3 sm:col-span-2">
            <Button type="submit" disabled={pending}>
              {pending ? 'Sending...' : 'Request Service'}
            </Button>
            <button
              type="button"
              className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              onClick={() => go(2)}
            >
              Back
            </button>
          </div>
        </div>

        {notice !== undefined && (
          <p role="alert" className="mt-4 text-sm font-medium text-foreground">
            {notice}
          </p>
        )}
      </form>
    </div>
  )
}
