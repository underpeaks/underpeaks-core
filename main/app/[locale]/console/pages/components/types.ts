// File: app/[locale]/console/pages/components/types.ts

import {
  FiList,
  FiFileText,
  FiEdit,
  FiGrid,
  FiImage,
  FiColumns,
  FiCalendar,
  FiShoppingCart,
  FiMap,
  FiMessageCircle,
  FiCode,
  FiLayout,
  FiUser,
  FiSearch,
  FiSettings,
  FiCreditCard,
  FiClipboard,
  FiHome,
  FiLogIn,
  FiUserPlus,
  FiKey,
  FiRefreshCcw,
  FiShield,
  FiLock,
  FiMail,
  FiCheckCircle,
  FiSliders,
  FiMenu,
  FiMinus,
  FiHeart,
} from 'react-icons/fi'

import { IconType } from 'react-icons'

// ---------------------------------------------------------------------------
// Page Item Types
// ---------------------------------------------------------------------------

export type PageVisibility = 'public' | 'admin' | 'draft' | 'authenticated'

// Legacy single-platform nav type — kept for backwards compatibility with
// records that haven't been re-saved since nav_settings was introduced.
export type NavType = 'none' | 'top-nav' | 'bottom-nav' | 'sidebar-nav' | 'drawer-nav'

// Mobile has two independent slots: a header bar and a bottom navigation.
export type MobileHeaderType = 'none' | 'app-bar'
export type MobileBottomType = 'none' | 'bottom-nav' | 'drawer-nav'

// Web has two independent slots: a header and a footer — both can be
// present on the same page at once, unlike the old single-select nav_type.
// NEW: 'top-nav-no-link' — renders the nav bar itself on this page, but this
// page does NOT appear as a clickable link inside that bar (e.g. a detail
// page that needs an id and shouldn't be a generic nav destination, but
// should still show the site chrome). Distinct from 'none', which renders
// no header at all.
export type WebHeaderType = 'none' | 'top-nav' | 'sidebar-nav' | 'top-nav-no-link'

// NEW: 'footer-no-link' — same idea as 'top-nav-no-link' but for the footer
// slot: footer renders, but this page is excluded from any footer nav
// links. Distinct from 'none', which renders no footer at all.
export type WebFooterType = 'none' | 'footer' | 'footer-no-link'

// Style of each bar. All four are optional: a page saved before they existed,
// or one that never picked a style, gets the first one in each list.
export type MobileHeaderVariant = 'standard' | 'greeting' | 'large-title' | 'search' | 'over-image' | 'tabs' | 'menu'
export type MobileBottomVariant = 'standard' | 'floating' | 'centre-action' | 'icons-only' | 'selected-label'
export type WebHeaderVariant    = 'top' | 'centred-logo' | 'store' | 'minimal'
export type WebFooterVariant    = 'columns' | 'minimal' | 'centred'

export interface MobileNavSettings {
  header: MobileHeaderType
  bottom: MobileBottomType
  // true = the app bar renders on this page, but this page is NOT listed as a
  // link inside the bar. Stored as a flag (header stays 'app-bar') so the
  // templates that check header === 'app-bar' keep working unchanged.
  header_no_link?: boolean
  header_variant?: MobileHeaderVariant
  bottom_variant?: MobileBottomVariant
}

export interface WebNavSettings {
  header: WebHeaderType
  footer: WebFooterType
  header_variant?: WebHeaderVariant
  footer_variant?: WebFooterVariant
}

export interface NavSettings {
  mobile: MobileNavSettings
  web:    WebNavSettings
}

export interface PageItem {
  page_id:          string
  name:             string
  slug:             string

  // Current field names (used by router and drawer)
  model_id:         string | null
  template_type:    string
  nav_type:         NavType        // legacy, still written for backwards compat
  nav_settings:      NavSettings | null

  // Legacy field names — kept optional for backwards compatibility
  // with old records that haven't been re-saved yet
  model?:           string | null
  template?:        string

  visibility:       PageVisibility
  page_type?:       'admin' | 'client'
  status?:          string
  hidden:           boolean
  is_system?:       boolean

  seo_title?:       string
  seo_description?: string
  seo_keywords?:    string[]

  featured_image?:  string | null
  custom_css?:      string | null
  custom_js?:       string | null

  created_at?:      string
  created_by?:      string
  updated_at?:      string | null
  published_at?:    string | null
  view_count?:      number

  project_id?:      string
  tenant_id?:       string
  organisation_id?: string | null
}

export interface ModelSummary {
  sm_id: string
  name:  string
}

// ---------------------------------------------------------------------------
// Template Types
// ---------------------------------------------------------------------------

export type TemplateDef = {
  id:     string
  name:   string
  locked: boolean
  icon:   IconType
}

export type TemplateGroup = {
  group:     string
  templates: TemplateDef[]
}

// ---------------------------------------------------------------------------
// Template Groups
// ---------------------------------------------------------------------------

export const TEMPLATE_GROUPS: TemplateGroup[] = [
  {
    group: 'Front End',
    templates: [
      {
        id:     'splash',
        name:   'Splash Screen',
        locked: false,
        icon:   FiImage,
      },
      {
        id:     'onboarding',
        name:   'Onboarding Screen',
        locked: false,
        icon:   FiSliders,
      },
    ],
  },
  {
    group: 'Views',
    templates: [
      {
        id:     'list',
        name:   'List View',
        locked: false,
        icon:   FiList,
      },
      {
        id:     'grid',
        name:   'Grid View',
        locked: false,
        icon:   FiGrid,
      },
      {
        id:     'detail',
        name:   'Detail View',
        locked: false,
        icon:   FiLayout,
      },
      {
        id:     'gallery',
        name:   'Gallery',
        locked: false,
        icon:   FiImage,
      },
      {
        id:     'kanban',
        name:   'Kanban',
        locked: false,
        icon:   FiColumns,
      },
      {
        id:     'calendar',
        name:   'Calendar',
        locked: false,
        icon:   FiCalendar,
      },
    ],
  },
  {
    group: 'Auth Flow',
    templates: [
      {
        id:     'sign_in',
        name:   'Sign In',
        locked: false,
        icon:   FiLogIn,
      },
      {
        id:     'sign_up',
        name:   'Sign Up',
        locked: false,
        icon:   FiUserPlus,
      },
      {
        id:     'forgot_password',
        name:   'Forgot Password',
        locked: false,
        icon:   FiKey,
      },
      {
        id:     'reset_password',
        name:   'Reset Password',
        locked: false,
        icon:   FiRefreshCcw,
      },
      {
        id:     'otp_request',
        name:   'Request OTP',
        locked: false,
        icon:   FiShield,
      },
      {
        id:     'otp_entry',
        name:   'Enter OTP',
        locked: false,
        icon:   FiLock,
      },
    ],
  },
  {
    group: 'Data Entry',
    templates: [
      {
        id:     'form',
        name:   'Form',
        locked: false,
        icon:   FiEdit,
      },
    ],
  },
  {
    group: 'Pages',
    templates: [
      {
        id:     'dashboard',
        name:   'Dashboard',
        locked: false,
        icon:   FiLayout,
      },
      {
        id:     'landing-hero-cta',
        name:   'Hero + CTA',
        locked: false,
        icon:   FiHome,
      },
      {
        id:     'landing-hero-features',
        name:   'Hero + Features',
        locked: false,
        icon:   FiHome,
      },
      {
        id:     'landing-hero-pricing',
        name:   'Hero + Pricing',
        locked: false,
        icon:   FiHome,
      },
      {
        id:     'landing-minimal',
        name:   'Minimal Landing',
        locked: false,
        icon:   FiHome,
      },
      {
        id:     'blog-post',
        name:   'Blog Post',
        locked: false,
        icon:   FiClipboard,
      },
      {
        id:     'profile',
        name:   'Profile',
        locked: false,
        icon:   FiUser,
      },
      {
        id:     'contact',
        name:   'Contact',
        locked: false,
        icon:   FiMail,
      },
    ],
  },
  {
    group: 'Commerce',
    templates: [
      {
        id:     'cart',
        name:   'Cart',
        locked: false,
        icon:   FiShoppingCart,
      },
      {
        id:     'wishlist',
        name:   'Wishlist',
        locked: false,
        icon:   FiHeart,
      },
      {
        id:     'checkout',
        name:   'Checkout',
        locked: false,
        icon:   FiCreditCard,
      },
      {
        id:     'wallet',
        name:   'Wallet',
        locked: false,
        icon:   FiCreditCard,
      },
      {
        id:     'invoice',
        name:   'Invoice',
        locked: false,
        icon:   FiClipboard,
      },
    ],
  },
  {
    group: 'Communication',
    templates: [
      {
        id:     'chat',
        name:   'Chat',
        locked: false,
        icon:   FiMessageCircle,
      },
      {
        id:     'messages',
        name:   'Messages',
        locked: false,
        icon:   FiMessageCircle,
      },
      {
        id:     'feed',
        name:   'Feed',
        locked: false,
        icon:   FiLayout,
      },
    ],
  },
  {
    group: 'Utility',
    templates: [
      {
        id:     'map',
        name:   'Map',
        locked: false,
        icon:   FiMap,
      },
      {
        id:     'search',
        name:   'Search',
        locked: false,
        icon:   FiSearch,
      },
      {
        id:     'settings',
        name:   'Settings',
        locked: false,
        icon:   FiSettings,
      },
    ],
  },
  {
    group: 'Custom',
    templates: [
      {
        id:     'custom',
        name:   'Custom',
        locked: false,
        icon:   FiCode,
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Nav Types (legacy single list — kept so old code referencing NAV_TYPES
// doesn't break; PageDrawer now uses the per-slot lists below)
// ---------------------------------------------------------------------------

export type NavTypeDef = {
  id:    NavType
  name:  string
  icon:  IconType
}

export const NAV_TYPES: NavTypeDef[] = [
  { id: 'none',         name: 'None',         icon: FiCode },
  { id: 'top-nav',      name: 'Top Nav',      icon: FiMenu },
  { id: 'bottom-nav',   name: 'Bottom Nav',   icon: FiMenu },
  { id: 'sidebar-nav',  name: 'Sidebar Nav',  icon: FiMenu },
  { id: 'drawer-nav',   name: 'Drawer Nav',   icon: FiMenu },
]

// ---------------------------------------------------------------------------
// Per-platform, per-slot Nav Types
// ---------------------------------------------------------------------------

// UI-only choice for the mobile header dropdown. 'app-bar-no-link' is never
// stored: it is saved as header:'app-bar' + header_no_link:true, so the
// templates that check header === 'app-bar' keep working. Use
// mobileHeaderChoice() to read it and applyMobileHeaderChoice() to save it.
export type MobileHeaderChoice = MobileHeaderType | 'app-bar-no-link'

export type MobileHeaderTypeDef = { id: MobileHeaderChoice; name: string; icon: IconType }
export type MobileBottomTypeDef = { id: MobileBottomType; name: string; icon: IconType }
export type WebHeaderTypeDef    = { id: WebHeaderType;    name: string; icon: IconType }
export type WebFooterTypeDef    = { id: WebFooterType;    name: string; icon: IconType }

export const MOBILE_HEADER_TYPES: MobileHeaderTypeDef[] = [
  { id: 'none',            name: 'None',              icon: FiCode },
  { id: 'app-bar',         name: 'App Bar',           icon: FiMenu },
  { id: 'app-bar-no-link', name: 'App Bar (No Link)', icon: FiMinus },
]

// Stored settings -> dropdown value
export function mobileHeaderChoice(m: MobileNavSettings): MobileHeaderChoice {
  return m.header === 'app-bar' && m.header_no_link ? 'app-bar-no-link' : m.header
}

// Dropdown value -> stored settings
export function applyMobileHeaderChoice(
  m: MobileNavSettings,
  choice: MobileHeaderChoice,
): MobileNavSettings {
  return {
    ...m,
    header: choice === 'app-bar-no-link' ? 'app-bar' : choice,
    header_no_link: choice === 'app-bar-no-link',
  }
}

export const MOBILE_BOTTOM_TYPES: MobileBottomTypeDef[] = [
  { id: 'none',       name: 'None',       icon: FiCode },
  { id: 'bottom-nav', name: 'Bottom Nav', icon: FiMenu },
  { id: 'drawer-nav', name: 'Drawer Nav', icon: FiMenu },
]

export const WEB_HEADER_TYPES: WebHeaderTypeDef[] = [
  { id: 'none',            name: 'None',              icon: FiCode },
  { id: 'top-nav',         name: 'Top Nav',           icon: FiMenu },
  { id: 'sidebar-nav',     name: 'Sidebar Nav',        icon: FiMenu },
  { id: 'top-nav-no-link', name: 'Top Nav (No Link)', icon: FiMinus },
]

export const WEB_FOOTER_TYPES: WebFooterTypeDef[] = [
  { id: 'none',           name: 'None',             icon: FiCode },
  { id: 'footer',         name: 'Footer',           icon: FiMinus },
  { id: 'footer-no-link', name: 'Footer (No Link)', icon: FiMinus },
]

// ---------------------------------------------------------------------------
// Bar styles (variants). The first entry of each list is the default.
// ---------------------------------------------------------------------------

export type NavVariantDef<T extends string> = { id: T; name: string; hint: string }

export const MOBILE_HEADER_VARIANTS: NavVariantDef<MobileHeaderVariant>[] = [
  { id: 'standard',    name: 'Standard',     hint: 'Back button, centred title and actions. Uses your design style\'s app bar colours.' },
  { id: 'greeting',    name: 'Greeting',     hint: 'Avatar, a small line and a name, with actions. For home pages.' },
  { id: 'large-title', name: 'Large title',  hint: 'Big title at the start with an optional small line above it.' },
  { id: 'search',      name: 'Search',       hint: 'Back button, search field and an optional filter button. For search and list pages.' },
  { id: 'over-image',  name: 'Over image',   hint: 'Transparent bar with round buttons on top of a full-width image.' },
  { id: 'tabs',        name: 'With tabs',    hint: 'Title with an underlined tab row below.' },
  { id: 'menu',        name: 'Menu button',  hint: 'A menu button that opens the drawer. Needs pages set to Drawer Nav, otherwise it falls back to Standard.' },
]

export const MOBILE_BOTTOM_VARIANTS: NavVariantDef<MobileBottomVariant>[] = [
  { id: 'standard',       name: 'Standard',         hint: 'Icon and label for every item.' },
  { id: 'floating',       name: 'Floating pill',    hint: 'Rounded bar that floats above the content.' },
  { id: 'centre-action',  name: 'Centre action',    hint: 'Raised middle button that opens your first Form page. Without a Form page it falls back to Standard.' },
  { id: 'icons-only',     name: 'Icons only',       hint: 'No labels. Fits five or more items.' },
  { id: 'selected-label', name: 'Selected shows label', hint: 'Only the selected item shows its label.' },
]

export const WEB_HEADER_VARIANTS: NavVariantDef<WebHeaderVariant>[] = [
  { id: 'top',          name: 'Top nav',        hint: 'Logo and links on one row. The default for stores and marketing pages.' },
  { id: 'centred-logo', name: 'Centred logo',   hint: 'Logo in the middle, links on one side and actions on the other.' },
  { id: 'store',        name: 'Store header',   hint: 'Logo, a search field (when you have a Search page) and a row of links below.' },
  { id: 'minimal',      name: 'Minimal',        hint: 'Logo and a menu button. For landing pages.' },
]

export const WEB_FOOTER_VARIANTS: NavVariantDef<WebFooterVariant>[] = [
  { id: 'columns', name: 'Columns',  hint: 'Name and links in up to three columns. The default.' },
  { id: 'minimal', name: 'Minimal',  hint: 'One row: name, links and copyright.' },
  { id: 'centred', name: 'Centred',  hint: 'Stacked and centred.' },
]

// Settings for a page that has nothing configured yet.
export const EMPTY_NAV_SETTINGS: NavSettings = {
  mobile: { header: 'none', bottom: 'none' },
  web:    { header: 'none', footer: 'none' },
}

// ---------------------------------------------------------------------------
// Flat List
// ---------------------------------------------------------------------------

export const TEMPLATES = TEMPLATE_GROUPS.flatMap((group) => group.templates)

// ---------------------------------------------------------------------------
// Labels
// ---------------------------------------------------------------------------

export const TEMPLATE_LABELS: Record<string, string> = Object.fromEntries(
  TEMPLATES.map((template) => [template.id, template.name])
)