import { describe, it, expect } from 'vitest'
import { decodeUnicodeEscapes } from './unicode'

describe('decodeUnicodeEscapes', () => {
  it('decodes standard \\uXXXX escape sequences', () => {
    expect(decodeUnicodeEscapes('A\\u00e7\\u00e3o')).toBe('Ação')
    expect(decodeUnicodeEscapes('Conclu\\u00eddo')).toBe('Concluído')
    expect(decodeUnicodeEscapes('\\u0048\\u0065\\u006c\\u006c\\u006f')).toBe('Hello')
  })

  it('decodes surrogate pairs (e.g. emojis)', () => {
    expect(decodeUnicodeEscapes('\\uD83D\\uDE80')).toBe('🚀')
    expect(decodeUnicodeEscapes('Launch \\uD83D\\uDE80 now')).toBe('Launch 🚀 now')
  })

  it('returns plain text unchanged', () => {
    expect(decodeUnicodeEscapes('Plain ASCII text')).toBe('Plain ASCII text')
    expect(decodeUnicodeEscapes('Already decoded: çãé')).toBe('Already decoded: çãé')
  })

  it('returns empty string for empty or nullish input', () => {
    expect(decodeUnicodeEscapes('')).toBe('')
    expect(decodeUnicodeEscapes(undefined)).toBe('')
    expect(decodeUnicodeEscapes(null)).toBe('')
  })

  it('decodes mixed text with escaped and unescaped characters', () => {
    expect(
      decodeUnicodeEscapes('Fix: \\u00e9xito no bot\\u00e3o (#42) \\u2705')
    ).toBe('Fix: éxito no botão (#42) ✅')
  })
})
