import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { REST_API_BASE_URL } from '@/shared/constants'

export async function GET(req: NextRequest) {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')?.value

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const res = await fetch(`${REST_API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch user' }, { status: res.status })
    }

    const response = await res.json()
    if (response.success) {
      return NextResponse.json(response.data)
    } else {
      return NextResponse.json({ error: response.message }, { status: res.status })
    }
  } catch (err) {
    console.error('Error in /api/auth/me:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
