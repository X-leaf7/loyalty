import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { REST_API_BASE_URL, TOKEN_NAME } from '@/shared/constants'

export async function GET(req: NextRequest) {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_NAME)?.value

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(req.url)

    const backendUrl = new URL(`${REST_API_BASE_URL}/members`)
    searchParams.forEach((value, key) => {
      backendUrl.searchParams.append(key, value)
    })

    const res = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })

    const response = await res.json()
    if (response.success) {
      return NextResponse.json(response.data)
    } else {
      return NextResponse.json({ error: response.message }, { status: res.status })
    }
    
    // if (!res.ok) {
    //   return NextResponse.json(
    //     { error: data?.detail || 'Failed to fetch members' },
    //     { status: res.status }
    //   )
    // }

    // return NextResponse.json(data)
  } catch (err) {
    console.error('Error in GET /api/members:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_NAME)?.value

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await req.json()

    const res = await fetch(`${REST_API_BASE_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    })

    const response = await res.json()
    if (response.success) {
      return NextResponse.json(response.data)
    } else {
      return NextResponse.json({ error: response.message }, { status: res.status })
    }

    // if (!res.ok) {
    //   return NextResponse.json(
    //     { error: data?.detail ?? 'Failed to create member' },
    //     { status: res.status }
    //   )
    // }

    // return NextResponse.json(data)
  } catch (err) {
    console.error('Error in POST /api/members:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
