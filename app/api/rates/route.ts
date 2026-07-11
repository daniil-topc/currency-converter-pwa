import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      next: { revalidate: 3600 },
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch rates' }, { status: 502 })
    }

    const data = await res.json()

    return NextResponse.json(
      {
        base: 'USD',
        rates: data.rates,
        updatedAt: data.time_last_update_utc,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      },
    )
  } catch {
    return NextResponse.json({ error: 'Failed to fetch rates' }, { status: 502 })
  }
}
