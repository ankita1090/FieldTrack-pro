import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // 1. Agar request login ya register hai, toh aage badhne do (Bina redirect loop ke)
  if (pathname === '/login' || pathname === '/register') {
    return NextResponse.next();
  }

  // 2. Auth Check: Cookie check karo
  const token = request.cookies.get('authToken');

  // 3. Agar token nahi hai, toh login par redirect karo
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

// Config: Sirf un pages par apply karo jo protected hain
export const config = {
  matcher: ['/dashboard/:path*', '/attendance/:path*', '/admin/:path*', '/settings/:path*'],
};