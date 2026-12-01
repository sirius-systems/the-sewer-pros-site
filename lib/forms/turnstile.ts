/**
 * Cloudflare Turnstile, browser side.
 *
 * The site key is public by design (it is shipped to every visitor); the secret
 * key lives only in the `TURNSTILE_SECRET_KEY` server variable and is checked in
 * `lib/forms/lead-server.ts`. The script is loaded on the visitor's first
 * interaction with a lead form, not on page load, and the widget uses
 * `interaction-only` so it stays invisible unless Cloudflare asks for a challenge.
 */
'use client'

import { useCallback, useEffect, useRef } from 'react'

/**
 * Public by design; inlined at build time (output: 'export'). Unset or empty means no
 * widget is rendered and the forms show their call-us notice instead of sending.
 */
const TURNSTILE_SITE_KEY = (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '').trim()

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      appearance?: 'always' | 'execute' | 'interaction-only'
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': (code?: string | number) => void
      'timeout-callback': () => void
      'unsupported-callback': () => void
      'before-interactive-callback': () => void
      'after-interactive-callback': () => void
    },
  ) => string
  reset: (widgetId?: string) => void
  remove: (widgetId?: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

let scriptPromise: Promise<void> | undefined

function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve()
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const el = document.createElement('script')
    el.src = SCRIPT_SRC
    el.async = true
    el.onload = () => resolve()
    el.onerror = () => {
      scriptPromise = undefined
      reject(new Error('turnstile script failed'))
    }
    document.head.appendChild(el)
  })
  return scriptPromise
}

/** How long to wait for a token per attempt, and the pause between polls. */
const TOKEN_WAIT_MS = 10_000
const POLL_MS = 100

export interface TurnstileResult {
  /** The single-use token, or '' when none was obtained. */
  token: string
  /** True when the visitor must tick the visible challenge: ask them to press Send again, not a failure. */
  pending: boolean
}

export interface TurnstileCheck {
  /** Attach to an empty div inside the form. */
  container: React.RefObject<HTMLDivElement | null>
  /** Loads the script and renders the widget once; safe to call on every interaction. */
  start: () => void
  /**
   * Resolves with a token, waiting up to about 10 seconds and retrying the widget once.
   * Logs one non-sensitive console line naming the failure stage when it gives up.
   */
  getToken: () => Promise<TurnstileResult>
  /** Tokens are single use: call after a send that reached the server. */
  reset: () => void
}

export function useTurnstile(): TurnstileCheck {
  const container = useRef<HTMLDivElement | null>(null)
  const widgetId = useRef<string | undefined>(undefined)
  const started = useRef(false)
  const token = useRef('')
  /** Set by a failure callback; holds the stage name only (never a token, key or form value). */
  const failure = useRef('')
  /** True while a visible challenge is waiting for the visitor. */
  const interactive = useRef(false)
  const logged = useRef(false)

  const logOnce = (stage: string) => {
    if (logged.current) return
    logged.current = true
    console.warn(`turnstile: ${stage}`)
  }

  const start = useCallback(() => {
    if (started.current) return
    started.current = true
    if (TURNSTILE_SITE_KEY === '') {
      // Not configured: never load the script or draw a widget. getToken() reports it, so a
      // submit shows the call-us notice and nothing is sent.
      failure.current = 'no-site-key'
      return
    }
    loadScript()
      .then(() => {
        if (!container.current || !window.turnstile || widgetId.current !== undefined) return
        widgetId.current = window.turnstile.render(container.current, {
          sitekey: TURNSTILE_SITE_KEY,
          appearance: 'interaction-only',
          callback: (t) => {
            token.current = t
            failure.current = ''
            interactive.current = false
          },
          'expired-callback': () => {
            token.current = ''
          },
          'error-callback': (code) => {
            token.current = ''
            failure.current = `error-callback code ${String(code ?? 'unknown')}`
          },
          'timeout-callback': () => {
            token.current = ''
            failure.current = 'timeout-callback'
          },
          'unsupported-callback': () => {
            failure.current = 'unsupported-callback'
          },
          'before-interactive-callback': () => {
            interactive.current = true
          },
          'after-interactive-callback': () => {
            interactive.current = false
          },
        })
      })
      .catch(() => {
        failure.current = widgetId.current === undefined && !window.turnstile ? 'script-load' : 'render'
      })
  }, [])

  const reset = useCallback(() => {
    token.current = ''
    if (widgetId.current !== undefined) window.turnstile?.reset(widgetId.current)
  }, [])

  /** Waits for a token, a failure, a visible challenge, or the deadline. */
  const waitOnce = useCallback(async (): Promise<'token' | 'pending' | string> => {
    const deadline = Date.now() + TOKEN_WAIT_MS
    while (Date.now() < deadline) {
      if (token.current !== '') return 'token'
      if (failure.current !== '') return failure.current
      if (interactive.current) return 'pending'
      await new Promise((r) => setTimeout(r, POLL_MS))
    }
    return token.current !== '' ? 'token' : 'wait-timeout'
  }, [])

  const getToken = useCallback(async (): Promise<TurnstileResult> => {
    start()
    let outcome = await waitOnce()
    if (outcome !== 'token' && outcome !== 'pending' && outcome !== 'no-site-key' && outcome !== 'script-load') {
      // One automatic retry: reset the widget and wait again.
      failure.current = ''
      if (widgetId.current !== undefined) window.turnstile?.reset(widgetId.current)
      const first = outcome
      outcome = await waitOnce()
      if (outcome !== 'token' && outcome !== 'pending') outcome = `${first}, retry ${outcome}`
    }
    if (outcome === 'token') return { token: token.current, pending: false }
    if (outcome === 'pending') return { token: '', pending: true }
    logOnce(outcome)
    return { token: '', pending: false }
  }, [start, waitOnce])

  useEffect(
    () => () => {
      if (widgetId.current !== undefined) window.turnstile?.remove(widgetId.current)
    },
    [],
  )

  return { container, start, getToken, reset }
}
