import { NextRequest } from 'next/server'

export function GET(request: NextRequest) {
  const title = request.nextUrl.searchParams.get('title') ?? 'QaydaBar тауары'
  const price = request.nextUrl.searchParams.get('price') ?? ''
  const escapeXml = (value: string) => value.replace(/[<>&'\"]/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[char] ?? char)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="#d9fbe4"/><rect x="48" y="48" width="544" height="300" rx="32" fill="#48d27a"/><circle cx="320" cy="190" r="92" fill="#087d3c" opacity=".22"/><text x="320" y="175" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" font-weight="700" fill="#ffffff">${escapeXml(title)}</text><text x="320" y="220" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" fill="#ffffff">Маңғыстау · ${escapeXml(price)}</text><text x="320" y="410" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#087d3c">QaydaBar</text></svg>`
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } })
}
