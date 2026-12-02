'use client'

import { useEffect, useState } from 'react'
import Script from 'next/script'
import { ensureGtag, isAnalyticsHost, measurementId } from '@/lib/analytics'

/**
 * Loads GA4 (gtag.js) directly, no Tag Manager (19 §104, §106).
 *
 * Renders nothing unless BOTH are true: `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set (inlined at build time)
 * and the page is being served from the canonical production host (from `NEXT_PUBLIC_SITE_URL`). The
 * host check runs in the browser, so a Cloudflare Pages preview build or localhost never loads the
 * script even if the variable leaked into that build. Set the variable in the Pages Production
 * environment only.
 *
 * The start-up commands (js, set, config) are queued by `ensureGtag` in lib/analytics/track.ts, which
 * `track()` also calls, so the first page_view is queued rather than lost while gtag.js downloads.
 * `send_page_view: false`: PageViewTracker sends page_view itself, including on route changes.
 * Privacy posture (owner decision pending, claude/form-fields-and-consent-decision.md): no banner,
 * Google Signals off, ad personalization off, no Google Ads link. No Consent Mode scripts here.
 */
export function Analytics() {
  const id = measurementId()
  const [load, setLoad] = useState(false)

  useEffect(() => {
    if (id === undefined || !isAnalyticsHost(window.location.hostname)) return
    ensureGtag(id)
    // Browser-only value, so it is read after mount rather than during render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoad(true)
  }, [id])

  if (id === undefined || !load) return null

  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
}
