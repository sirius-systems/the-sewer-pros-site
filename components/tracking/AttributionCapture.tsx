'use client'

import { useEffect } from 'react'
import { captureAttribution } from '@/lib/forms/attribution'

/** Stores first-touch UTM and referrer for the lead forms. Renders nothing. */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution()
  }, [])
  return null
}
