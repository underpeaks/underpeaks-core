// app/lib/styles.ts (Core)
//
// Which design styles Core offers. The rest are hosted-only.
// This list drives the UI (lock badge, disabled button) and the theme save
// route. It is NOT the real lock: Studio re-checks on every generation and
// replaces any hosted-only style, so editing this file gains nothing.
// Keep it in sync with CORE_STYLE_IDS in Studio's app/lib/codegen/styles.ts.

export const DEFAULT_STYLE = 'material'

// 11 of 23 styles are free in Core; 12 are hosted-only.
export const CORE_STYLE_IDS: readonly string[] = [
  'material', 'cupertino', 'fluent', 'carbon', 'ant-design',
  'bento', 'flat', 'swiss', 'minimalist', 'monochrome', 'paper',
]

export function isCoreStyle(id: string): boolean {
  return CORE_STYLE_IDS.includes(id)
}