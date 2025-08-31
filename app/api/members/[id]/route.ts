import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { REST_API_BASE_URL } from '@/shared/constants'
import { TOKEN_NAME } from '@/shared/constants'

export async function GET(
    _: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_NAME)?.value

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params

  try {
    const res = await fetch(`${REST_API_BASE_URL}/members/${id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch member' }, { status: res.status })
    }

    const response = await res.json()
    if (response.success) {
      return NextResponse.json(response.data)
    } else {
      return NextResponse.json({ error: response.message }, { status: res.status })
    }
    // return NextResponse.json(data)
  } catch (err) {
    console.error('Error in GET /api/members/[id]:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_NAME)?.value

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params

  try {
    const body = await req.json()

    const res = await fetch(`${REST_API_BASE_URL}/members/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to update member' }, { status: res.status })
    }

    const response = await res.json()
    if (response.success) {
      return NextResponse.json(response.data)
    } else {
      return NextResponse.json({ error: response.message }, { status: res.status })
    }
    // return NextResponse.json(data)
  } catch (err) {
    console.error('Error in PUT /api/members/[id]:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_NAME)?.value

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params

  try {
    const res = await fetch(`${REST_API_BASE_URL}/members/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to delete member' }, { status: res.status })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Error in DELETE /api/members/[id]:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
