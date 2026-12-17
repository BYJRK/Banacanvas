import type { MessageKey } from './i18n/messages'

const DYNAMIC_IMPORT_PATTERNS = [
  'failed to fetch dynamically imported module',
  'importing a module script failed',
  'error loading dynamically imported module',
  'unable to preload css',
]

const NETWORK_ERROR_MESSAGES = new Set([
  'failed to fetch',
  'load failed',
  'networkerror when attempting to fetch resource.',
  'networkerror when attempting to fetch resource',
  'fetch failed',
])

/** Map raw browser module-load and network errors to user-friendly localized messages. */
export function formatRequestError(e: unknown, t: (key: MessageKey) => string): string {
  const msg = e instanceof Error ? e.message : String(e)
  const lower = msg.trim().toLowerCase()
  if (DYNAMIC_IMPORT_PATTERNS.some((pattern) => lower.includes(pattern))) {
    return t('moduleLoadFailed')
  }
  if (NETWORK_ERROR_MESSAGES.has(lower)) {
    return t('networkRequestFailed')
  }
  return msg
}