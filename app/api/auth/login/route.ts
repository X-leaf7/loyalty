import { NextRequest, NextResponse } from 'next/server'
import { signInWithEmailAndPassword, getIdToken } from 'firebase/auth'
import { firebaseAuth } from '@/shared/lib'
import { TOKEN_NAME, REST_API_BASE_URL } from '@/shared/constants'

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    const userCredential = await signInWithEmailAndPassword(firebaseAuth, email, password)
    const firebaseUser = userCredential.user

    const token = await getIdToken(firebaseUser)

    const res = await fetch(`${REST_API_BASE_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const user = await res.json()

    if (!res.ok) {
      return NextResponse.json(
        { error: user?.detail || 'Failed to login' },
        { status: res.status }
      )
    }

    const response = NextResponse.json(user)
    response.cookies.set(TOKEN_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24, // 1 day
    })

    return response
  } catch (err) {
    console.error('Error while logging in:', err)
    return NextResponse.json({ error: 'Failed to login' }, { status: 500 })
  }
}
