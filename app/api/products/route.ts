import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { desc, eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { product } from '@/lib/db/schema'

const ADMIN_EMAIL = 'aytekeorazaliyew314@gmail.com'

async function getSession() {
  return auth.api.getSession({ headers: await headers() })
}

function toClientProduct(row: typeof product.$inferSelect) {
  return { id: row.id, title: row.name, price: row.price, image: row.imageUrl, store: 'Verified store', address: row.address, whatsapp: row.phone, ownerId: row.userId }
}

export async function GET() {
  const session = await getSession()
  if (!session?.user) return NextResponse.json({ products: [] }, { status: 401 })
  const rows = await db.select().from(product).orderBy(desc(product.createdAt))
  return NextResponse.json({ products: rows.map(toClientProduct) })
}

export async function POST(request: Request) {
  const session = await getSession()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Sign in to save products.' }, { status: 401 })
  const body = await request.json()
  const products = Array.isArray(body.products) ? body.products : []
  if (!products.length) return NextResponse.json({ error: 'No products to save.' }, { status: 400 })
  const rows = products.filter((item: unknown): item is Record<string, unknown> => Boolean(item && typeof item === 'object')).map((item: Record<string, unknown>) => ({ id: String(item.id ?? crypto.randomUUID()), userId, name: String(item.title ?? item.name ?? 'Unnamed product').slice(0, 240), category: String(item.category ?? 'all').slice(0, 40), price: Math.max(0, Math.round(Number(item.price) || 0)), address: String(item.address ?? 'Aktau, Mangystau Region').slice(0, 240), phone: String(item.whatsapp ?? item.phone ?? '').slice(0, 40), imageUrl: typeof item.image === 'string' ? item.image : null, sourceUrl: typeof body.sourceUrl === 'string' ? body.sourceUrl.slice(0, 500) : null })).filter((item: { name: string; price: number }) => item.name && item.price > 0)
  if (!rows.length) return NextResponse.json({ error: 'No valid products to save.' }, { status: 400 })
  await db.insert(product).values(rows).onConflictDoUpdate({ target: product.id, set: { name: rows[0].name, price: rows[0].price, address: rows[0].address, phone: rows[0].phone, imageUrl: rows[0].imageUrl } })
  return NextResponse.json({ products: rows.map((row: typeof product.$inferInsert) => ({ id: row.id, title: row.name, price: row.price, image: row.imageUrl, store: 'Verified store', address: row.address, whatsapp: row.phone, ownerId: row.userId })) })
}

export async function DELETE(request: Request) {
  const session = await getSession()
  if (!session?.user) return NextResponse.json({ error: 'Sign in required.' }, { status: 401 })
  const { id } = await request.json()
  const existing = await db.select({ ownerId: product.userId }).from(product).where(eq(product.id, String(id))).limit(1)
  const isAdmin = session.user.email.toLowerCase() === ADMIN_EMAIL
  if (!existing[0]) return NextResponse.json({ error: 'Product not found.' }, { status: 404 })
  if (existing[0].ownerId !== session.user.id && !isAdmin) return NextResponse.json({ error: 'You can only delete your own products.' }, { status: 403 })
  await db.delete(product).where(eq(product.id, String(id)))
  return NextResponse.json({ ok: true })
}
