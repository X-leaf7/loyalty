import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"
import { REST_API_BASE_URL, TOKEN_NAME } from "@/shared/constants"

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_NAME)?.value
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params

  try {
    const res = await fetch(`${REST_API_BASE_URL}/business/rules/${id}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    })

    const response = await res.json()
    if (response.success) {
      return NextResponse.json(response.data)
    } else {
      return NextResponse.json({ error: response.message }, { status: res.status })
    }
    // if (!res.ok) {
    //   return NextResponse.json({ error: data.detail || "Failed to fetch rule" }, { status: res.status })
    // }

    // return NextResponse.json(data)
  } catch (error) {
    console.error("Error in GET /api/rules/[id]:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_NAME)?.value
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params

  const body = await req.json()

  try {
    const res = await fetch(`${REST_API_BASE_URL}/business/rules/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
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
    //   return NextResponse.json({ error: data.detail || "Failed to update rule" }, { status: res.status })
    // }

    // return NextResponse.json(data)
  } catch (error) {
    console.error("Error in PATCH /api/rules/[id]:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_NAME)?.value
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params

  try {
    const res = await fetch(`${REST_API_BASE_URL}/business/rules/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!res.ok) {
      const data = await res.json()
      return NextResponse.json({ error: data.detail || "Failed to delete rule" }, { status: res.status })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error in DELETE /api/rules/[id]:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
