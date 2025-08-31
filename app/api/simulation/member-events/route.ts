import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { REST_API_BASE_URL, TOKEN_NAME } from '@/shared/constants'

export async function POST(req: NextRequest) {
    const cookieStore = await cookies()
    const token = cookieStore.get(TOKEN_NAME)?.value

    if (!token) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
        const body = await req.json()

        const res = await fetch(`${REST_API_BASE_URL}/members/activities/simulate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(body)
        })

        const data = await res.json()

        if (!res.ok) {
            return NextResponse.json({ error: data?.detail || "Failed to create random users" })
        }

        return NextResponse.json(data)
    } catch (error) {
        console.error("Error in POST /api/members/activities/simulate", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
