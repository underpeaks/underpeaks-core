// File: app/lib/codegen/flags.ts
//
// One list of feature flags, shared by the console page (to draw it and lock
// it) and by the generate route (to enforce the lock in code). The same file
// lives in Core and in Studio, unchanged.

export type Edition = 'core' | 'hosted'

export type FlagOption = {
  value: string
  label: string
  soon?: boolean   // not built yet: shown, but cannot be picked
  rtl?:  boolean   // language options: reads right to left
}

export type FlagDef = {
  id:          string
  label:       string
  description: string
  group:       string
  type:        'toggle' | 'select' | 'page' | 'multiselect'   // 'page' holds a page_id ('' = automatic); 'multiselect' holds the picked values as 'a,b,c'
  default:     boolean | string
  core:        boolean          // available in Core (hosted has everything that is built)
  soon?:       boolean          // not built in any edition yet
  options?:    FlagOption[]
  dependsOn?:  string           // shown (and meaningful) only while this toggle is on
  showWhen?:   { id: string; equals: boolean | string }   // ...and while that flag has this value
  pageTemplates?: string[]      // page flags: which template_types can be picked (empty = any)
  autoLabel?:  string           // page flags: text for the '' (automatic) choice
  preferTemplate?: string       // page flags: list pages of this template first
}

// A page as the flags screen needs it (from GET /api/pages).
export type PageOption = { page_id: string; name: string; template_type: string }

export const FLAG_GROUP_ORDER = [
  'Flutter code generation',
  'Next.js code generation',
  'Appearance',
  'App features',
  'Authentication',
  'Localisation',
  'App behaviour',
] as const

const LANGUAGE_OPTIONS: FlagOption[] = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'pt', label: 'Português' },
  { value: 'ar', label: 'العربية', rtl: true },
]

export const FLAGS: FlagDef[] = [
  // -- Flutter -------------------------------------------------------------
  { id: 'flutter-state', label: 'State Management', group: 'Flutter code generation',
    description: 'Which state management library to use in generated Flutter code',
    type: 'select', default: 'riverpod', core: true,
    options: [
      { value: 'riverpod', label: 'Riverpod (recommended)' },
      { value: 'provider', label: 'Provider' },
      { value: 'bloc',     label: 'BLoC' },
      // Shown but not pickable yet. Remove `soon: true` once flutter analyze is clean with it selected.
      { value: 'none',     label: 'None (plain Flutter)', },
    ] },

  // -- Next.js -------------------------------------------------------------
  { id: 'nextjs-state', label: 'State Management', group: 'Next.js code generation',
    description: 'Which state library to use in generated Next.js code',
    type: 'select', default: 'zustand', core: true,
    options: [
      { value: 'zustand',       label: 'Zustand (recommended)' },
      { value: 'react-query',   label: 'React Query' },
      { value: 'jotai',         label: 'Jotai' },
    ] },

  // -- Appearance ----------------------------------------------------------
  { id: 'dark-mode', label: 'Dark Mode', group: 'Appearance',
    description: 'Allow users to switch between light and dark themes',
    type: 'toggle', default: true, core: true },
  { id: 'system-theme', label: 'Follow System Theme', group: 'Appearance',
    description: 'Automatically match device light/dark mode',
    type: 'toggle', default: true, core: true, dependsOn: 'dark-mode' },
  { id: 'dark-mode-placement', label: 'Theme switch placement', group: 'Appearance',
    description: 'Where users find the light/dark switch',
    type: 'select', default: 'page', core: true, dependsOn: 'dark-mode',
    options: [
      { value: 'page',   label: 'On a page (usually Settings)' },
      { value: 'nav',    label: 'App bar / nav bar' },
      { value: 'footer', label: 'Footer / bottom nav', soon: true },
    ] },
  { id: 'dark-mode-page', label: 'Theme switch page', group: 'Appearance',
    description: 'The page that shows the light/dark switch',
    type: 'page', default: '', core: true, dependsOn: 'dark-mode',
    showWhen: { id: 'dark-mode-placement', equals: 'page' },
    pageTemplates: ['settings'], autoLabel: 'Automatic (first Settings page)' },

  // -- App features --------------------------------------------------------
  { id: 'search', label: 'Search', group: 'App features',
    description: 'Add a search box to your app',
    type: 'toggle', default: false, core: true },
  { id: 'search-mode', label: 'Search placement', group: 'App features',
    description: 'Show search as a widget on a page, or give it a page of its own',
    type: 'select', default: 'widget', core: true, dependsOn: 'search',
    options: [
      { value: 'widget', label: 'Widget on a page' },
      { value: 'page',   label: 'Its own page' },
    ] },
  { id: 'search-widget-page', label: 'Search widget page', group: 'App features',
    description: 'The list or grid page that gets the search box',
    type: 'page', default: '', core: true, dependsOn: 'search',
    showWhen: { id: 'search-mode', equals: 'widget' },
    pageTemplates: ['list', 'grid'], autoLabel: 'Automatic (every list and grid page)' },
  { id: 'search-own-page', label: 'Search page', group: 'App features',
    description: 'The Search page to use. Whether it appears in the nav bar or footer is set on that page, under Pages.',
    type: 'page', default: '', core: true, dependsOn: 'search',
    showWhen: { id: 'search-mode', equals: 'page' },
    pageTemplates: ['search'], autoLabel: 'Automatic (first Search page)' },
  { id: 'add-edit', label: 'Add / Edit records', group: 'App features',
    description: 'Off means the add and edit screens are not generated at all',
    type: 'toggle', default: true, core: true },
  { id: 'add-edit-page', label: 'Add / Edit page', group: 'App features',
    description: 'The list or grid page that gets Add and Edit. Other list pages are read-only, and the add/edit screens for their data are not generated.',
    type: 'page', default: '', core: true, dependsOn: 'add-edit',
    pageTemplates: ['list', 'grid'], autoLabel: 'Automatic (every list and grid page)' },

  // -- Authentication ------------------------------------------------------
  { id: 'social-login', label: 'Social Login', group: 'Authentication',
    description: 'Let users sign in with an account they already have. Connect each provider under Integrations first. Flutter apps also get Apple when any other is picked (App Store rule).',
    type: 'toggle', default: false, core: false },
  { id: 'social-providers', label: 'Social providers', group: 'Authentication',
    description: 'The sign-in buttons to show',
    type: 'multiselect', default: 'google', core: false, dependsOn: 'social-login',
    options: [
      { value: 'google',    label: 'Google' },
      { value: 'apple',     label: 'Apple' },
      { value: 'facebook',  label: 'Facebook' },
      { value: 'x',         label: 'X (Twitter)' },
      { value: 'github',    label: 'GitHub' },
      { value: 'discord',   label: 'Discord' },
      { value: 'microsoft', label: 'Microsoft' },
      { value: 'linkedin',  label: 'LinkedIn' },
    ] },
  { id: '2fa', label: 'Two-Factor Authentication', group: 'Authentication',
    description: 'Users can protect their account with an authenticator app (Google Authenticator, Authy, 1Password). Asked after the password, magic-link code or social sign-in. Users turn it on from the Settings page. Needs a Settings page and a Sign In page.',
    type: 'toggle', default: false, core: false },
  { id: 'require-2fa', label: 'Require Two-Factor', group: 'Authentication',
    description: 'Every user must set it up: right after signing in without it, the app makes them. Enforced by the generated app, not by the data API.',
    type: 'toggle', default: false, core: false, dependsOn: '2fa' },
  { id: 'biometric', label: 'Biometric Login', group: 'Authentication',
    description: 'Sign in with fingerprint or Face ID after the first password sign-in (Flutter apps only)',
    type: 'toggle', default: false, core: false },
  { id: 'biometric-lock', label: 'Lock the app when it opens', group: 'Authentication',
    description: 'Also ask for fingerprint, Face ID or the device PIN every time the app opens (Flutter apps only)',
    type: 'toggle', default: false, core: false, dependsOn: 'biometric' },
  { id: 'magic-link', label: 'Magic Link (email code)', group: 'Authentication',
    description: 'Passwordless sign-in: the user gets a 6-digit code by email and types it in (apps with a Sign In page)',
    type: 'toggle', default: false, core: false },
  { id: 'sso', label: 'SSO / SAML', group: 'Authentication',
    description: 'Enterprise single sign-on integration',
    type: 'toggle', default: false, core: false, soon: true },

  // -- Localisation --------------------------------------------------------
  { id: 'multi-language', label: 'Multi-language Support', group: 'Localisation',
    description: "Translate the app's own text (buttons, settings, messages) into the languages you pick. Your own content stays as you entered it.",
    type: 'toggle', default: false, core: false },
  { id: 'languages', label: 'Languages', group: 'Localisation',
    description: 'The languages users can choose from',
    type: 'multiselect', default: 'en', core: false, dependsOn: 'multi-language',
    options: LANGUAGE_OPTIONS },
  { id: 'default-language', label: 'Default language', group: 'Localisation',
    description: 'Shown first, before the user picks one',
    type: 'select', default: 'en', core: false, dependsOn: 'multi-language',
    options: LANGUAGE_OPTIONS.map(({ value, label }) => ({ value, label })) },
  { id: 'language-page', label: 'Language switch page', group: 'Localisation',
    description: 'The page that shows the language picker',
    type: 'page', default: '', core: false, dependsOn: 'multi-language',
    pageTemplates: ['settings'], autoLabel: 'Automatic (first Settings page)' },
  { id: 'rtl-support', label: 'RTL Support', group: 'Localisation',
    description: 'Mirror the layout for right-to-left languages (Arabic). Only generated when you pick one.',
    type: 'toggle', default: true, core: false, dependsOn: 'multi-language' },

  // -- App behaviour -------------------------------------------------------
  { id: 'offline-mode', label: 'Offline Mode', group: 'App behaviour',
    description: 'Keep pages and data the user has opened, so they still show without a connection',
    type: 'toggle', default: false, core: false },
  { id: 'push-notifications', label: 'Push Notifications', group: 'App behaviour',
    description: 'Push notifications through your own Firebase project. Needs Firebase Cloud Messaging connected under Integrations',
    type: 'toggle', default: false, core: false },
]

export type FlagValue  = boolean | string
export type FlagValues = Record<string, FlagValue>

// Built, and allowed in this edition.
export function isAvailable(flag: FlagDef, edition: Edition): boolean {
  if (flag.soon) return false
  return edition === 'hosted' || flag.core
}

// Why a flag is locked, for the badge. null = not locked.
export function lockReason(flag: FlagDef, edition: Edition): 'soon' | 'hosted' | null {
  if (isAvailable(flag, edition)) return null
  if (edition === 'core' && !flag.core) return 'hosted'
  return 'soon'
}

// Effective value of one flag: what is saved if it is valid and allowed,
// otherwise the default.
export function flagValue(flag: FlagDef, edition: Edition, saved: Record<string, unknown> | undefined): FlagValue {
  if (!isAvailable(flag, edition)) return flag.default
  const raw = saved?.[flag.id]
  if (flag.type === 'toggle') return typeof raw === 'boolean' ? raw : (flag.default as boolean)
  if (flag.type === 'page') return typeof raw === 'string' && raw.length <= 200 ? raw : (flag.default as string)
  if (flag.type === 'multiselect') {
    const picked = new Set(typeof raw === 'string' ? raw.split(',') : [])
    const valid  = (flag.options ?? []).filter((o) => !o.soon && picked.has(o.value)).map((o) => o.value)
    return valid.length > 0 ? valid.join(',') : (flag.default as string)
  }
  const ok = flag.options?.some((o) => o.value === raw && !o.soon)
  return ok ? (raw as string) : (flag.default as string)
}

// Whether a flag applies right now: its parent toggle is on and its
// showWhen condition holds (checked up the whole chain). The screen hides a
// flag that does not apply, and resolveFlags returns its default.
export function isVisible(flag: FlagDef, edition: Edition, saved: Record<string, unknown> | undefined): boolean {
  if (flag.dependsOn) {
    const parent = FLAGS.find((f) => f.id === flag.dependsOn)
    if (!parent || !isVisible(parent, edition, saved) || flagValue(parent, edition, saved) !== true) return false
  }
  if (flag.showWhen) {
    const parent = FLAGS.find((f) => f.id === flag.showWhen!.id)
    if (!parent || !isVisible(parent, edition, saved) || flagValue(parent, edition, saved) !== flag.showWhen.equals) return false
  }
  return true
}

// The server calls this before generating. Whatever the client saved, locked
// flags and invalid values come back as defaults, so editing Core's UI
// cannot switch on something Core does not include. A flag that does not
// apply (its parent is off) also comes back as its default.
export function resolveFlags(edition: Edition, saved: unknown): FlagValues {
  const src = saved && typeof saved === 'object' ? (saved as Record<string, unknown>) : undefined
  const out: FlagValues = {}
  for (const flag of FLAGS) {
    out[flag.id] = isVisible(flag, edition, src) ? flagValue(flag, edition, src) : flag.default
  }
  return out
}

// Page flags hold a page_id the client chose. The server checks it against
// the project's real pages: an id that is not a page of this project, or
// whose template is not allowed for that flag, goes back to automatic.
export function sanitizePageFlags(values: FlagValues, pages: PageOption[]): FlagValues {
  const out: FlagValues = { ...values }
  for (const flag of FLAGS) {
    if (flag.type !== 'page') continue
    const id = out[flag.id]
    if (typeof id !== 'string' || id === '') continue
    const page = pages.find((p) => p.page_id === id)
    const allowed = !flag.pageTemplates || flag.pageTemplates.length === 0 || (page && flag.pageTemplates.includes(page.template_type))
    if (!page || !allowed) out[flag.id] = ''
  }
  return out
}