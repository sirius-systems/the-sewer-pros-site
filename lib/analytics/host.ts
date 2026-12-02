/**
 * Analytics runs only on the canonical production host. NEXT_PUBLIC_GA_MEASUREMENT_ID is inlined at
 * build time, so a Cloudflare Pages preview build would otherwise send data if the variable were set
 * for that environment. The host comes from NEXT_PUBLIC_SITE_URL (the canonical origin), never a literal.
 */
export function analyticsHostname(raw: string | undefined = process.env.NEXT_PUBLIC_SITE_URL): string | undefined {
  if (raw === undefined || raw.trim() === '') return undefined
  try {
    return new URL(raw.trim()).hostname
  } catch {
    return undefined
  }
}

/** True only when `hostname` is exactly the canonical host. Unset or invalid canonical origin means false. */
export function isAnalyticsHost(hostname: string, canonical: string | undefined = analyticsHostname()): boolean {
  return canonical !== undefined && hostname === canonical
}
