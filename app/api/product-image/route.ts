import { NextRequest } from 'next/server'

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[char] ?? char)
}

function artwork(title: string, variant: number) {
  const lower = title.toLowerCase()
  const hue = (variant * 37) % 360
  const color = `hsl(${hue} 62% 42%)`
  if (lower.includes('iphone') || lower.includes('samsung') || lower.includes('xiaomi')) return `<rect x="255" y="78" width="130" height="220" rx="20" fill="${color}"/><rect x="265" y="92" width="110" height="175" rx="12" fill="#d9fbe4"/><circle cx="320" cy="283" r="7" fill="#fff"/>`
  if (lower.includes('құлақ') || lower.includes('jbl')) return `<path d="M245 210v-40a75 75 0 0 1 150 0v40" fill="none" stroke="${color}" stroke-width="30" stroke-linecap="round"/><rect x="230" y="190" width="42" height="95" rx="20" fill="${color}"/><rect x="368" y="190" width="42" height="95" rx="20" fill="${color}"/>`
  if (lower.includes('сағат') || lower.includes('watch')) return `<rect x="276" y="78" width="88" height="220" rx="30" fill="${color}"/><rect x="287" y="130" width="66" height="100" rx="18" fill="#d9fbe4"/><path d="M320 150v30l20 15" fill="none" stroke="#087d3c" stroke-width="6"/>`
  if (lower.includes('кока') || lower.includes('суы') || lower.includes('сыра') || lower.includes('шай')) return `<path d="M270 85h100l-10 215H280z" fill="${color}"/><rect x="280" y="145" width="80" height="75" rx="8" fill="#fff" opacity=".9"/><circle cx="320" cy="182" r="22" fill="#48d27a"/>`
  if (lower.includes('аяқ') || lower.includes('nike') || lower.includes('adidas')) return `<path d="M235 255c50-10 75-75 105-115 20 40 45 70 90 92 30 15 45 48 5 60H250c-25 0-35-25-15-37z" fill="${color}"/><path d="M270 235h100" stroke="#fff" stroke-width="8"/>`
  if (lower.includes('шам') || lower.includes('lamp')) return `<path d="M255 110h130l-25 100h-80z" fill="${color}"/><path d="M320 210v70M275 290h90" stroke="#087d3c" stroke-width="12" stroke-linecap="round"/>`
  if (lower.includes('шәйнек') || lower.includes('kettle')) return `<path d="M255 145h125v100a55 55 0 0 1-125 0z" fill="${color}"/><path d="M380 170c65-10 65 70 0 65M280 125h75" fill="none" stroke="#087d3c" stroke-width="12" stroke-linecap="round"/>`
  if (lower.includes('дөңгелек') || lower.includes('michelin')) return `<circle cx="320" cy="190" r="105" fill="${color}"/><circle cx="320" cy="190" r="48" fill="#d9fbe4"/><circle cx="320" cy="190" r="20" fill="#087d3c"/>`
  return `<rect x="245" y="105" width="150" height="150" rx="26" fill="${color}"/><path d="M275 245h90M290 275h60" stroke="#087d3c" stroke-width="12" stroke-linecap="round"/><circle cx="320" cy="180" r="42" fill="#d9fbe4"/>`
}

export function GET(request: NextRequest) {
  const title = request.nextUrl.searchParams.get('title') ?? 'QaydaBar тауары'
  const price = request.nextUrl.searchParams.get('price') ?? ''
  const variant = Number(request.nextUrl.searchParams.get('variant') ?? 0) || 0
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="#d9fbe4"/><rect x="32" y="32" width="576" height="320" rx="36" fill="#b9f2ca"/>${artwork(title, variant)}<text x="320" y="395" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#087d3c">${escapeXml(title)}</text><text x="320" y="430" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" fill="#087d3c">Маңғыстау · ${escapeXml(price)}</text></svg>`
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } })
}
