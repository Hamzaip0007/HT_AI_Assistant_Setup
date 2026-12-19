import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

// First gate: block every /admin page (except login) without a valid session cookie.
export async function middleware(req) {
  const { pathname } = req.nextUrl;
  if (pathname === '/admin/login' || pathname === '/admin/setup') return NextResponse.next();
  const token = req.cookies.get('ats_admin')?.value;
  try {
    if (!token) throw new Error('no token');
    await jwtVerify(token, new TextEncoder().encode(process.env.SESSION_SECRET || ''), { algorithms: ['HS256'] });
    return NextResponse.next();
  } catch {
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    url.search = '';
    return NextResponse.redirect(url);
  }
}

export const config = { matcher: ['/admin/:path*'] };
