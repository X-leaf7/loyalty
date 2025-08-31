import { NextRequest, NextResponse } from 'next/server'
import { TOKEN_NAME } from '@/shared/constants'

export async function POST(req: NextRequest) {
  const { token } = await req.json()

  const response = NextResponse.json({ success: true })
  response.cookies.set(TOKEN_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24,
  })

  return response
}
