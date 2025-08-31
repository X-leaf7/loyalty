import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { REST_API_BASE_URL, TOKEN_NAME } from '@/shared/constants'

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_NAME)?.value
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params;

  try {
    const res = await fetch(`${REST_API_BASE_URL}/business/${id}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const data = await res.json()
    if (!res.ok) {
      return NextResponse.json({ error: data?.detail || 'Failed to fetch business' }, { status: res.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error in GET /api/business/[id]:', error)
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
    const formData = await req.formData()

    const res = await fetch(`${REST_API_BASE_URL}/business/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    })

    const response = await res.json()
    if (response.success) {
      return NextResponse.json(response.data)
    } else {
      return NextResponse.json({ error: response.message }, { status: res.status })
    }
    // if (!res.ok) {
    //   return NextResponse.json({ error: data?.detail || 'Failed to update business' }, { status: res.status })
    // }

    // return NextResponse.json(data)
  } catch (error) {
    console.error('Error in PUT /api/business/[id]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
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
    const res = await fetch(`${REST_API_BASE_URL}/business/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (!res.ok) {
      const data = await res.json()
      return NextResponse.json({ error: data?.detail || 'Failed to delete business' }, { status: res.status })
    }

    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error('Error in DELETE /api/business/[id]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
