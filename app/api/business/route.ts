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
    // Extract query parameters from the incoming request
    const { searchParams } = new URL(req.url)

    // Append those params to the backend URL
    const backendUrl = new URL(`${REST_API_BASE_URL}/business`)
    searchParams.forEach((value, key) => {
      backendUrl.searchParams.append(key, value)
    })

    const res = await fetch(backendUrl.toString(), {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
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
    //     { error: data?.detail || 'Failed to fetch businesses' },
    //     { status: res.status }
    //   )
    // }

    // return NextResponse.json(data)
  } catch (error) {
    console.error('Error in GET /api/businesses:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_NAME)?.value

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const contentType = req.headers.get("content-type")

    // Check if the request contains FormData (file upload)
    if (contentType?.includes("multipart/form-data")) {
      // Handle FormData for file uploads
      const formData = await req.formData()

      const res = await fetch(`${REST_API_BASE_URL}/business`, {
        method: "POST",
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
      //   return NextResponse.json({ error: data?.detail || "Failed to create business" }, { status: res.status })
      // }

      // return NextResponse.json(data)
    } else {
      const body = await req.json()

      const res = await fetch(`${REST_API_BASE_URL}/business`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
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
      //   return NextResponse.json({ error: data?.detail || "Failed to create business" }, { status: res.status })
      // }

      // return NextResponse.json(data)
    }
  } catch (error) {
    console.error("Error in POST /api/business:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
