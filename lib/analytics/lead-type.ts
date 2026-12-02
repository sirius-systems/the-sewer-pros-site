import type { LeadType } from './events'

/**
 * Lead type for reporting: general, inspection or pre_purchase (careers is set by the careers form).
 * Derived from stable ids only: the selected service, the contact form issue value, the page audience.
 * Real estate is cut with `audience_id`, not here.
 */
const PRE_PURCHASE_AUDIENCES = ['aud-home-buyers', 'aud-home-sellers', 'aud-real-estate-agents', 'aud-home-inspectors']
const PRE_PURCHASE_ISSUES = ['prepurchase', 'agent-inspector']
const INSPECTION_SERVICES = [
  'svc-sewer-camera-inspection',
  'svc-sewer-line-locating',
  'svc-sewer-cleaning-camera-inspection',
  'svc-recurring-sewer-backup-diagnosis',
]
const INSPECTION_ISSUES = ['sewer-backup']

export function deriveLeadType(input: { serviceId?: string; issue?: string; audienceId?: string }): Exclude<LeadType, 'careers'> {
  const { serviceId, issue, audienceId } = input
  if (serviceId === 'svc-pre-purchase-sewer-inspection') return 'pre_purchase'
  if (issue !== undefined && PRE_PURCHASE_ISSUES.includes(issue)) return 'pre_purchase'
  if (audienceId !== undefined && PRE_PURCHASE_AUDIENCES.includes(audienceId)) return 'pre_purchase'
  if (serviceId !== undefined && INSPECTION_SERVICES.includes(serviceId)) return 'inspection'
  if (issue !== undefined && INSPECTION_ISSUES.includes(issue)) return 'inspection'
  return 'general'
}
