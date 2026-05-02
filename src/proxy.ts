import { NextRequest, NextResponse } from 'next/server'
import { cookies, headers } from 'next/headers'
import { auth } from '@/lib/auth'

// 1. Specify protected and public routes
// const protectedRoutes = ['/home']

export default async function proxy(req: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return NextResponse.redirect(new URL('/sign-in', req.url))
  }

  // 4. Redirect to /login if the user is not authenticated

  return NextResponse.next()
}

// Routes Proxy should not run on
export const config = {
  // matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
  matcher: '/'
}
