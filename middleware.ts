import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Protect all /admin routes except /admin/login
    if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
        const token = request.cookies.get('admin-token')?.value;

        if (!token) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }

        // Basic token presence check (full verification happens in API routes)
        if (token.length < 10) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }
    }

    // If already logged in, redirect away from login page
    if (pathname === '/admin/login') {
        const token = request.cookies.get('admin-token')?.value;
        if (token && token.length >= 10) {
            return NextResponse.redirect(new URL('/admin', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
