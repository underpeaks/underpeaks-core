// File: app/lib/publicApi.ts (Core)

/**
 * publicApi.ts
 *
 * Shared helpers for the public developer REST gateway (api-public/v1/...).
 * Used by the [table]/[id] route. The [table] route still carries its own
 * copies of these; move it over to this file when convenient (anything that
 * is not DB access belongs in a library function, not in a route).
 *
 * Auth: API key passed as X-API-Key, validated via validateCoreApiKey, with
 * the same DB-backed rate limit as the [table] route (100 requests/minute per
 * key, counters on nxf_system_apis).
 */

import { NextResponse }            from 'next/server'
import type { NextRequest }        from 'next/server'
import { getConfiguredAdapter }    from '@/app/lib/getConfiguredAdapter'
import { validateCoreApiKey }      from '@/app/lib/coreApiAuth'

const RATE_LIMIT = 100
const WINDOW_MS  = 60_000

export function corsHeaders(): Record<string, string> {
  return {
    'Access-Control-Allow-Origin':  '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-API-Key, X-Customer-Token, Authorization',
  }
}

export const IDENT = /^[A-Za-z_][A-Za-z0-9_]{0,62}$/

/** System tables are never reachable through the generic CRUD routes. */
export function isBlockedTable(name: string): boolean {
  return (
    !IDENT.test(name) ||
    name.startsWith('nxf_system_') ||
    name === 'nxf_users' ||
    name === 'nxf_storage'
  )
}

export function modelColumns(model: any): any[] {
  const schema = model?.schema ?? {}
  return Array.isArray(schema) ? schema : (schema.columns ?? [])
}

/** The primary key column name of a model, or null. */
export function primaryKeyName(model: any): string | null {
  const pk = modelColumns(model).find((c: any) => c.is_primary || c.primary_key)
  return pk?.name ?? null
}

/** Drop hidden columns (never the primary key) from a record before it leaves. */
export function stripHidden(model: any, record: any): any {
  if (!record || typeof record !== 'object') return record
  const columns = modelColumns(model)
  const pk      = columns.find((c: any) => c.is_primary || c.primary_key)
  const hidden  = new Set(
    columns.filter((c: any) => c.hidden && c.name !== pk?.name).map((c: any) => c.name)
  )
  const safe: Record<string, unknown> = {}
  Object.entries(record).forEach(([k, v]) => { if (!hidden.has(k)) safe[k] = v })
  return safe
}

export function serverError(label: string, err: any) {
  console.error(`[api-public] ${label} failed:`, err?.message)
  return NextResponse.json({ error: 'Internal server error' }, { status: 500, headers: corsHeaders() })
}

export async function validateApiKey(
  req: NextRequest,
): Promise<{ valid: boolean; error?: string; status?: number; key?: any }> {
  const apiKey = req.headers.get('X-API-Key') ?? req.headers.get('x-api-key') ?? ''

  try {
    const auth = await validateCoreApiKey(apiKey)
    if (!auth.ok) {
      return { valid: false, error: auth.message, status: auth.status }
    }

    const adapter  = getConfiguredAdapter()
    const dbConfig = adapter.config

    const prefix = apiKey.slice(0, 16)
    const allKeys: any[] = await (adapter as any).readAll(dbConfig, 'nxf_system_apis')
    const keyRecord = (allKeys ?? []).find(
      (k: any) =>
        k.key_prefix === prefix &&
        k.status     === 'active' &&
        k.project_id === auth.projectId
    )

    if (!keyRecord) {
      return { valid: false, error: 'Invalid or revoked API key', status: 401 }
    }

    const now           = Date.now()
    const resetAt       = keyRecord.rate_limit_reset_at
      ? new Date(keyRecord.rate_limit_reset_at).getTime()
      : 0
    const count         = keyRecord.rate_limit_count ?? 0
    const windowExpired = now > resetAt

    const newCount   = windowExpired ? 1 : count + 1
    const newResetAt = windowExpired
      ? new Date(now + WINDOW_MS).toISOString()
      : keyRecord.rate_limit_reset_at

    const api_id = keyRecord.api_id ?? keyRecord.id
    const idCol  = keyRecord.api_id ? 'api_id' : 'id'

    // Fire and forget: don't block the response on the counter write.
    adapter.update!(dbConfig, 'nxf_system_apis', api_id, {
      rate_limit_count:    newCount,
      rate_limit_reset_at: newResetAt,
      last_used_at:        new Date().toISOString(),
    }, idCol).catch((err: any) =>
      console.error('[api-public] Rate limit update failed:', err.message)
    )

    if (!windowExpired && count >= RATE_LIMIT) {
      return {
        valid:  false,
        error:  `Rate limit exceeded. Limit is ${RATE_LIMIT} requests per minute.`,
        status: 429,
      }
    }

    return { valid: true, key: keyRecord }
  } catch (err: any) {
    console.error('[api-public] API key validation failed:', err.message)
    return { valid: false, error: 'API key validation failed', status: 500 }
  }
}

/**
 * The model for a table name. Core is single-tenant, so this matches on the
 * table name alone (the project id in the URL is Studio's, not guaranteed to
 * match Core's local rows).
 */
export async function getModelForTable(tableName: string): Promise<any | null> {
  try {
    if (isBlockedTable(tableName)) return null
    const adapter   = getConfiguredAdapter()
    const dbConfig  = adapter.config
    const allModels = await adapter.readAll!(dbConfig, 'nxf_system_models')
    return (allModels ?? []).find((m: any) => m.name === tableName) ?? null
  } catch {
    return null
  }
}