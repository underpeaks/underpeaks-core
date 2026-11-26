// app/lib/codegen/styles.ts
//
// Single source of truth for design styles. The same file lives in Studio and
// in Core, unchanged. Core uses it only to draw the Styles screen (which styles
// are locked). Enforcement happens in Studio, in the generate route, because
// Core is open source and anything checked in Core can be edited out.

export const ALL_STYLE_IDS = [
  'material', 'cupertino', 'fluent', 'carbon', 'ant-design',
  'glassmorphism', 'neumorphism', 'claymorphism', 'skeuomorphism', 'aurora',
  'bento', 'flat', 'brutalism', 'neubrutalism', 'retro-y2k', 'pixel',
  'cyberpunk-neon', 'dark-oled', 'minimalist', 'swiss', 'editorial',
  'monochrome', 'paper',
] as const

export type StyleId = typeof ALL_STYLE_IDS[number]

export const DEFAULT_STYLE: StyleId = 'material'

// Styles available in Core. Everything else is hosted-only.
// 5 of 23 free, 18 locked. Edit this list to change the split.
export const CORE_STYLE_IDS: readonly StyleId[] = [
  'material', 'cupertino', 'fluent', 'flat', 'minimalist',
]

export function isStyleId(value: unknown): value is StyleId {
  return typeof value === 'string' && (ALL_STYLE_IDS as readonly string[]).includes(value)
}

export function isCoreStyle(id: StyleId): boolean {
  return CORE_STYLE_IDS.includes(id)
}

export interface ResolvedStyle {
  style:      StyleId
  downgraded: boolean   // true when a Core request asked for a hosted-only style
}

// Unknown or missing -> default. Core + locked style -> default, downgraded.
export function resolveStyle(source: 'hosted' | 'core', requested: unknown): ResolvedStyle {
  const id: StyleId = isStyleId(requested) ? requested : DEFAULT_STYLE
  if (source === 'core' && !isCoreStyle(id)) {
    return { style: DEFAULT_STYLE, downgraded: true }
  }
  return { style: id, downgraded: false }
}