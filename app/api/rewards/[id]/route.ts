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

    const { id } = await params

    try {
        const res = await fetch(`${REST_API_BASE_URL}/business/rewards/${id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })

        const response = await res.json()
        if (response.success) {
            return NextResponse.json(response.data)
        } else {
            return NextResponse.json({ error: response.message }, { status: res.status })
        }

        // if (!res.ok) {
        //     return NextResponse.json({ error: data?.detail || 'Failed to fetch reward' }, { status: res.status })
        // }

        // return NextResponse.json(data)
    } catch (error) {
        console.error(`Error in GET /api/rewards/${id}:`, error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function PATCH(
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
        const contentType = req.headers.get("content-type")

        if (contentType?.includes("multipart/form-data")) {
            const formData = await req.formData()

            console.log('processing with form data: ', formData)

            const res = await fetch(`${REST_API_BASE_URL}/business/rewards/${id}`, {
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
            //     return NextResponse.json({ error: data?.detail || 'Failed to update reward' }, { status: res.status })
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
            //     return NextResponse.json(
            //         { error: data?.detail || "Failed to update reward" },
            //         { status: res.status }
            //     )
            // }

            // return NextResponse.json(data)
        }
    } catch (error) {
        console.error(`Error in PATCH /api/rewards/${id}:`, error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
