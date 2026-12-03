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

function matchesFilters(product: NonNullable<ReturnType<typeof normalize>>, filters: { query?: string; category?: string; city?: string; minPrice?: number; maxPrice?: number }) {
  const haystack = `${product.title} ${product.store} ${product.address}`.toLocaleLowerCase()
  const queryMatch = !filters.query || haystack.includes(filters.query.toLocaleLowerCase())
  const categoryMatch = !filters.category || filters.category === 'all' || haystack.includes(filters.category.toLocaleLowerCase())
  const cityMatch = !filters.city || haystack.includes(filters.city.toLocaleLowerCase())
  const minMatch = filters.minPrice === undefined || product.price >= filters.minPrice
  const maxMatch = filters.maxPrice === undefined || product.price <= filters.maxPrice
  return queryMatch && categoryMatch && cityMatch && minMatch && maxMatch
}

async function syncCatalog(input: { url: string; query?: string; category?: string; city?: string; minPrice?: number; maxPrice?: number }) {
  const source = new URL(String(input.url))
  if (!['http:', 'https:'].includes(source.protocol) || blockedHosts.includes(source.hostname)) throw new Error('Only public HTTPS/HTTP sources are allowed.')
  const response = await fetch(source, { headers: { accept: 'application/json, application/xml, text/xml, text/csv' }, signal: AbortSignal.timeout(10000), next: { revalidate: 300 } })
  if (!response.ok) throw new Error(`Source returned ${response.status}.`)
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('json')) throw new Error('Connect a JSON API/feed. HTML scraping is not enabled.')
  const payload = await response.json()
  const rows = Array.isArray(payload) ? payload : Array.isArray(payload.products) ? payload.products : Array.isArray(payload.items) ? payload.items : Array.isArray(payload.data) ? payload.data : []
  const products = rows.filter(isProduct).map(normalize).filter((product: ReturnType<typeof normalize>): product is NonNullable<ReturnType<typeof normalize>> => Boolean(product)).filter((product: NonNullable<ReturnType<typeof normalize>>) => matchesFilters(product, input))
  return { ok: true, products, syncedAt: new Date().toISOString(), count: products.length, filters: { query: input.query ?? '', category: input.category ?? 'all', city: input.city ?? '', minPrice: input.minPrice, maxPrice: input.maxPrice } }
}

export async function POST(request: Request) {
  try {
    const input = await request.json()
    return NextResponse.json(await syncCatalog(input))
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to sync source.' }, { status: 400 })
  }
}

export async function GET(request: Request) {
  try {
    const params = new URL(request.url).searchParams
    return NextResponse.json(await syncCatalog({ url: params.get('url') ?? '', query: params.get('q') ?? undefined, category: params.get('category') ?? undefined, city: params.get('city') ?? undefined, minPrice: params.has('minPrice') ? Number(params.get('minPrice')) : undefined, maxPrice: params.has('maxPrice') ? Number(params.get('maxPrice')) : undefined }))
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to sync source.' }, { status: 400 })
  }
}
