import { NextResponse } from 'next/server'

const blockedHosts = ['localhost', '127.0.0.1', '0.0.0.0', '169.254.169.254']

function isProduct(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && ('name' in value || 'title' in value) && ('price' in value || 'cost' in value))
}

function normalize(value: Record<string, unknown>, index: number) {
  const title = String(value.name ?? value.title ?? '').trim()
  const price = Number(String(value.price ?? value.cost ?? '').replace(/[^0-9.]/g, ''))
  if (!title || !Number.isFinite(price) || price <= 0) return null
  return { id: String(value.id ?? value.sku ?? `${Date.now()}-${index}`), title, price: Math.round(price), image: typeof value.image === 'string' ? value.image : typeof value.image_url === 'string' ? value.image_url : null, store: String(value.store ?? value.shop ?? ''), address: String(value.address ?? ''), whatsapp: String(value.whatsapp ?? value.phone ?? ''), instagram: String(value.instagram ?? '') }
}

export async function POST(request: Request) {
  try {
    const { url } = await request.json()
    const source = new URL(String(url))
    if (!['http:', 'https:'].includes(source.protocol) || blockedHosts.includes(source.hostname)) return NextResponse.json({ error: 'Only public HTTPS/HTTP sources are allowed.' }, { status: 400 })
    const response = await fetch(source, { headers: { accept: 'application/json, application/xml, text/xml, text/csv' }, signal: AbortSignal.timeout(10000), next: { revalidate: 300 } })
    if (!response.ok) return NextResponse.json({ error: `Source returned ${response.status}.` }, { status: 422 })
    const contentType = response.headers.get('content-type') ?? ''
    if (!contentType.includes('json')) return NextResponse.json({ error: 'Connect a JSON API/feed. HTML scraping is not enabled.' }, { status: 422 })
    const payload = await response.json()
    const rows = Array.isArray(payload) ? payload : Array.isArray(payload.products) ? payload.products : Array.isArray(payload.items) ? payload.items : []
    const products = rows.filter(isProduct).map(normalize).filter(Boolean)
    return NextResponse.json({ ok: true, products, syncedAt: new Date().toISOString(), count: products.length })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to sync source.' }, { status: 400 })
  }
}
