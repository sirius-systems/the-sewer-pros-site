'use client'

import type { ReactNode } from 'react'
import { trackEmailClick } from '@/lib/analytics'
import type { AnalyticsContext, CtaLocation } from '@/lib/analytics'

/**
 * A `mailto:` link that records an `email_click`. The address is used for the href only and is
 * never sent to analytics. Mirrors TrackedPhoneLink.
 */
export interface TrackedEmailLinkProps {
  email: string
  ctaLocation: CtaLocation
  context?: Omit<AnalyticsContext, 'cta_location'>
  className?: string
  children: ReactNode
}

export function TrackedEmailLink({ email, ctaLocation, context = {}, className, children }: TrackedEmailLinkProps) {
  return (
    <a href={`mailto:${email}`} className={className} onClick={() => trackEmailClick(ctaLocation, context)}>
      {children}
    </a>
  )
}
