import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { TOKEN_NAME } from '@/shared/constants'

export async function POST(req: NextRequest) {
  const response = NextResponse.json({ success: true })

  response.cookies.set({
    name: TOKEN_NAME,
    value: '',
    path: '/',
    httpOnly: true,
    expires: new Date(0),
  })

  return response
}
