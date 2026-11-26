// File: app/[locale]/console/settings/appearance/feature-flags/FeatureFlagsPage.tsx
'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { FiLock }          from 'react-icons/fi'
import { useTheme }        from '@/app/[locale]/console/themePage/ThemeContext'
import {
  FLAGS,
  FLAG_GROUP_ORDER,
  flagValue,
  isAvailable,
  isVisible,
  lockReason,
  type FlagDef,
  type PageOption,
} from '@/app/lib/codegen/flags'

// Core edition: the flags marked core in app/lib/codegen/flags.ts are
// selectable, the rest are greyed with a lock. The same file lives in Studio,
// and the generate route there enforces the lock, so editing this page does
// not unlock anything.
const EDITION = 'core' as const

export default function FeatureFlagsPage() {
  const t = useTranslations('featureFlagsPage')
  const { theme, setFlags, saveTheme, saving, saved, error } = useTheme()
  const flags = theme.flags as Record<string, unknown>

  const set = (id: string, value: boolean | string) => setFlags({ ...theme.flags, [id]: value })

  const hostedLabel = t.has('hostedOnly') ? t('hostedOnly') : 'Hosted plan'
  const soonLabel   = t.has('comingSoon')  ? t('comingSoon')  : 'Coming soon'

  // Pages of this project, for the page pickers. A failed load only costs the
  // pickers their list; everything else on the screen still works.
  const [pages, setPages]           = useState<PageOption[]>([])
  const [pagesState, setPagesState] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let cancelled = false
    fetch('/api/pages')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data) => {
        if (cancelled) return
        const list = Array.isArray(data?.pages) ? data.pages : []
        setPages(list
          .filter((p: any) => p && p.visibility !== 'admin' && p.page_type !== 'admin')
          .map((p: any) => ({ page_id: String(p.page_id), name: String(p.name ?? p.slug ?? ''), template_type: String(p.template_type ?? '') })))
        setPagesState('ready')
      })
      .catch(() => { if (!cancelled) setPagesState('error') })
    return () => { cancelled = true }
  }, [])

  const pageOptions = (flag: FlagDef): PageOption[] => {
    const allowed = flag.pageTemplates ?? []
    const list    = pages.filter((p) => allowed.length === 0 || allowed.includes(p.template_type))
    if (!flag.preferTemplate) return list
    return [...list].sort((a, b) => Number(b.template_type === flag.preferTemplate) - Number(a.template_type === flag.preferTemplate))
  }

  const noPageLabel    = t.has('noMatchingPage')   ? t('noMatchingPage')   : 'No matching page yet. Add one under Pages.'
  const pagesFailLabel = t.has('pagesLoadFailed')  ? t('pagesLoadFailed')   : 'Pages could not be loaded.'

  const groups = FLAG_GROUP_ORDER
    .map((name) => ({ name, flags: FLAGS.filter((f) => f.group === name && isVisible(f, EDITION, flags)) }))
    .filter((g) => g.flags.length > 0)

  const renderControl = (flag: FlagDef) => {
    const available = isAvailable(flag, EDITION)
    const value     = flagValue(flag, EDITION, flags)
    const disabled  = !available

    if (flag.type === 'page') {
      const options = pageOptions(flag)
      const shown   = options.some((p) => p.page_id === value) ? (value as string) : ''
      return (
        <div className="flex flex-col items-end gap-1">
          <select
            value={shown}
            onChange={(e) => set(flag.id, e.target.value)}
            disabled={disabled}
            aria-label={flag.label}
            className="px-3 py-1.5 text-sm border border-gray-200 rounded-md bg-white text-gray-800 disabled:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed max-w-[16rem]"
          >
            <option value="">{flag.autoLabel ?? 'Automatic'}</option>
            {options.map((p) => (
              <option key={p.page_id} value={p.page_id}>{p.name}</option>
            ))}
          </select>
          {pagesState === 'error' && <p className="text-[10px] text-red-600">{pagesFailLabel}</p>}
          {pagesState === 'ready' && options.length === 0 && <p className="text-[10px] text-gray-400">{noPageLabel}</p>}
        </div>
      )
    }

    if (flag.type === 'multiselect' && flag.options) {
      const picked = new Set(String(value).split(','))
      const toggle = (v: string) => {
        const next = new Set(picked)
        if (next.has(v)) { if (next.size > 1) next.delete(v) } else next.add(v)
        set(flag.id, flag.options!.filter((o) => next.has(o.value)).map((o) => o.value).join(','))
      }
      return (
        <div className="flex flex-wrap justify-end gap-1.5 max-w-[22rem]" role="group" aria-label={flag.label}>
          {flag.options.map((opt) => {
            const on = picked.has(opt.value)
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={on}
                disabled={disabled || opt.soon}
                onClick={() => toggle(opt.value)}
                className={`px-2.5 py-1 text-xs font-medium rounded-full border transition disabled:opacity-50 disabled:cursor-not-allowed ${
                  on ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-800 border-gray-200'
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      )
    }

    if (flag.type === 'select' && flag.options) {
      return (
        <select
          value={value as string}
          onChange={(e) => set(flag.id, e.target.value)}
          disabled={disabled}
          aria-label={flag.label}
          className="px-3 py-1.5 text-sm border border-gray-200 rounded-md bg-white text-gray-800 disabled:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {flag.options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.soon}>
              {opt.label}{opt.soon ? ` (${soonLabel.toLowerCase()})` : ''}
            </option>
          ))}
        </select>
      )
    }

    const on = value === true && available
    return (
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={flag.label}
        onClick={() => { if (!disabled) set(flag.id, !on) }}
        disabled={disabled}
        className={`relative w-10 h-5 rounded-full transition-colors shrink-0 ${
          on ? 'bg-gray-900' : 'bg-gray-200'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
          on ? 'translate-x-5' : 'translate-x-0'
        }`} />
      </button>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-base font-bold text-gray-900">{t('heading')}</h2>
        <p className="text-xs text-gray-400 mt-1">{t('subheading')}</p>
      </div>

      {groups.map((group) => (
        <div key={group.name} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{group.name}</p>
          </div>

          <div className="divide-y divide-gray-100">
            {group.flags.map((flag) => {
              const reason = lockReason(flag, EDITION)
              return (
                <div key={flag.id} className={`flex items-center gap-4 py-3.5 ${flag.dependsOn ? 'pl-10 pr-5 bg-gray-50' : 'px-5'}`}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-gray-800">{flag.label}</p>
                      {reason && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-gray-100 border border-gray-200 text-gray-500 text-[9px] font-bold rounded uppercase">
                          <FiLock size={8} /> {reason === 'hosted' ? hostedLabel : soonLabel}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-gray-400 mt-0.5">{flag.description}</p>
                  </div>
                  {renderControl(flag)}
                </div>
              )
            })}
          </div>
        </div>
      ))}

      {error && (
        <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{error}</div>
      )}

      <button
        onClick={saveTheme}
        disabled={saving}
        className="self-start px-6 py-2.5 text-sm font-medium rounded-md bg-gray-900 text-white disabled:opacity-40 transition"
      >
        {saved ? t('savedMessage') : saving ? t('saveButtonSaving') : t('saveButtonIdle')}
      </button>
    </div>
  )
}