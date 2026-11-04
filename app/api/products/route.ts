import { NextResponse } from 'next/server'
import { desc, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { product } from '@/lib/db/schema'

const PUBLIC_CATALOG_OWNER = 'public'

function toClientProduct(row: typeof product.$inferSelect) {
  return {
    id: row.id,
    title: row.name,
    price: row.price,
    image: row.imageUrl,
    store: 'Verified store',
    address: row.address,
    whatsapp: row.phone,
  }
}

export async function GET() {
  const rows = await db.select().from(product).where(eq(product.userId, PUBLIC_CATALOG_OWNER)).orderBy(desc(product.createdAt))
  return NextResponse.json({ products: rows.map(toClientProduct) })
}

export async function POST(request: Request) {
  const body = await request.json()
  const products = Array.isArray(body.products) ? body.products : []
  if (!products.length) return NextResponse.json({ error: 'No products to save.' }, { status: 400 })

  const rows = products.filter((item: unknown): item is Record<string, unknown> => Boolean(item && typeof item === 'object')).map((item: Record<string, unknown>) => ({
    id: String(item.id ?? crypto.randomUUID()),
    userId: PUBLIC_CATALOG_OWNER,
    name: String(item.title ?? item.name ?? 'Unnamed product').slice(0, 240),
    category: String(item.category ?? 'all').slice(0, 40),
    price: Math.max(0, Math.round(Number(item.price) || 0)),
    address: String(item.address ?? 'Aktau, Mangystau Region').slice(0, 240),
    phone: String(item.whatsapp ?? item.phone ?? '').slice(0, 40),
    imageUrl: typeof item.image === 'string' ? item.image : null,
    sourceUrl: typeof body.sourceUrl === 'string' ? body.sourceUrl.slice(0, 500) : null,
  })).filter((item: { name: string; price: number }) => item.name && item.price > 0)

  if (!rows.length) return NextResponse.json({ error: 'No valid products to save.' }, { status: 400 })
  await db.insert(product).values(rows).onConflictDoUpdate({ target: product.id, set: { name: rows[0].name, price: rows[0].price, address: rows[0].address, phone: rows[0].phone, imageUrl: rows[0].imageUrl } })
  return NextResponse.json({ products: rows.map((row: typeof product.$inferInsert) => ({ id: row.id, title: row.name, price: row.price, image: row.imageUrl, store: 'Verified store', address: row.address, whatsapp: row.phone })) })
}
