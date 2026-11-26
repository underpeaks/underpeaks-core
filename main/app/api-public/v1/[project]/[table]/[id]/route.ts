// File: app/api-public/v1/[project]/[table]/[id]/route.ts (Core)

/**
 * api-public/v1/[project]/[table]/[id]/route.ts
 *
 * One record by its primary key, the way the generated Flutter and Next.js
 * apps (and hosted) call it:
 *
 *   GET    /api-public/v1/<project>/<table>/<id>  -> { data: {...}, record: {...} }
 *   PUT    /api-public/v1/<project>/<table>/<id>  -> { success, data, record }
 *   PATCH  /api-public/v1/<project>/<table>/<id>  -> same as PUT (partial update)
 *   DELETE /api-public/v1/<project>/<table>/<id>  -> { success: true }
 *
 * The id is matched against the model's primary key column, never against
 * other columns. Same rules as the [table] route: API key + rate limit, system
 * tables blocked, hidden fields stripped from responses (never the primary
 * key), only real model columns can be written.
 */

import { NextRequest, NextResponse } from 'next/server'
import { getConfiguredAdapter }      from '@/app/lib/getConfiguredAdapter'
import {
  corsHeaders,
  getModelForTable,
  IDENT,
  modelColumns,
  primaryKeyName,
  serverError,
  stripHidden,
  validateApiKey,
} from '@/app/lib/publicApi'

type Ctx = { params: Promise<{ project: string; table: string; id: string }> }

// Columns a client may never write through this route.
const PROTECTED = new Set(['project_id', 'tenant_id', 'created_at'])

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() })
}

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status, headers: corsHeaders() })
}

/** Auth + model + primary key, shared by every method. */
async function prepare(req: NextRequest, ctx: Ctx) {
  const { table, id } = await ctx.params

  const auth = await validateApiKey(req)
  if (!auth.valid) return { error: fail(auth.error ?? 'Unauthorized', auth.status ?? 401) }

  const model = await getModelForTable(table)
  if (!model) return { error: fail(`Table '${table}' not found`, 404) }

  const pkName = primaryKeyName(model) ?? 'id'
  if (!IDENT.test(pkName)) return { error: fail('Invalid primary key', 500) }

  return { table, id: decodeURIComponent(id), model, pkName }
}

async function findRecord(table: string, pkName: string, id: string) {
  const adapter  = getConfiguredAdapter()
  const dbConfig = adapter.config
  const all      = await adapter.readAll!(dbConfig, table)
  return (all ?? []).find((r: any) => String(r?.[pkName]) === id) ?? null
}

export async function GET(req: NextRequest, ctx: Ctx) {
  try {
    const p = await prepare(req, ctx)
    if ('error' in p) return p.error

    const record = await findRecord(p.table, p.pkName, p.id)
    if (!record) return fail('Record not found', 404)

    const safe = stripHidden(p.model, record)
    return NextResponse.json({ data: safe, record: safe }, { headers: corsHeaders() })
  } catch (err: any) {
    return serverError('GET [id]', err)
  }
}

async function update(req: NextRequest, ctx: Ctx, label: string) {
  try {
    const p = await prepare(req, ctx)
    if ('error' in p) return p.error

    let body: any
    try { body = await req.json() } catch {
      return fail('Invalid JSON body', 400)
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return fail('Invalid body', 400)
    }

    // Only real model columns, never the primary key or protected columns.
    const columns = new Set(modelColumns(p.model).map((c: any) => c.name))
    const data: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(body)) {
      if (!IDENT.test(k)) return fail(`Invalid field name '${k.slice(0, 40)}'`, 400)
      if (k === p.pkName || PROTECTED.has(k) || !columns.has(k)) continue
      data[k] = v
    }

    const existing = await findRecord(p.table, p.pkName, p.id)
    if (!existing) return fail('Record not found', 404)

    const adapter  = getConfiguredAdapter()
    const dbConfig = adapter.config
    const updated  = await adapter.update!(dbConfig, p.table, p.id, {
      ...data,
      updated_at: new Date().toISOString(),
    }, p.pkName)

    const saved = stripHidden(
      p.model,
      updated && typeof updated === 'object' ? updated : { ...existing, ...data },
    )
    return NextResponse.json(
      { success: true, data: saved, record: saved },
      { headers: corsHeaders() },
    )
  } catch (err: any) {
    return serverError(label, err)
  }
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  return update(req, ctx, 'PUT [id]')
}

export async function PATCH(req: NextRequest, ctx: Ctx) {
  return update(req, ctx, 'PATCH [id]')
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
  try {
    const p = await prepare(req, ctx)
    if ('error' in p) return p.error

    const existing = await findRecord(p.table, p.pkName, p.id)
    if (!existing) return fail('Record not found', 404)

    const adapter  = getConfiguredAdapter()
    const dbConfig = adapter.config
    await adapter.delete!(dbConfig, p.table, p.id, p.pkName)

    return NextResponse.json({ success: true }, { headers: corsHeaders() })
  } catch (err: any) {
    return serverError('DELETE [id]', err)
  }
}