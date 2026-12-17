import { describe, expect, it } from 'vitest'
import { formatRequestError } from '../src/networkError'
import { en } from './helpers'

const t = (key: keyof typeof en) => en[key]

describe('formatRequestError', () => {
  it('maps Vite dynamic import failures to moduleLoadFailed', () => {
    expect(formatRequestError(new TypeError('Failed to fetch dynamically imported module: https://banacanvas.vercel.app/assets/dist-D_IOlr35.js'), t))
      .toBe(en.moduleLoadFailed)
    expect(formatRequestError(new TypeError('Importing a module script failed.'), t))
      .toBe(en.moduleLoadFailed)
    expect(formatRequestError(new TypeError('error loading dynamically imported module: https://example.com/chunk.js'), t))
      .toBe(en.moduleLoadFailed)
    expect(formatRequestError(new Error('Unable to preload CSS for /assets/style.css'), t))
      .toBe(en.moduleLoadFailed)
  })

  it('maps generic browser fetch failures to networkRequestFailed', () => {
    expect(formatRequestError(new TypeError('Failed to fetch'), t)).toBe(en.networkRequestFailed)
    expect(formatRequestError(new TypeError('Load failed'), t)).toBe(en.networkRequestFailed)
    expect(formatRequestError(new TypeError('NetworkError when attempting to fetch resource.'), t)).toBe(en.networkRequestFailed)
  })

  it('preserves detailed API or application error messages', () => {
    expect(formatRequestError(new Error('Invalid API key'), t)).toBe('Invalid API key')
    expect(formatRequestError('HTTP 429', t)).toBe('HTTP 429')
  })
})