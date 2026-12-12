import { NextResponse } from 'next/server';

// Adresses que Vercel Authentication protège déjà (seul le compte Vercel du propriétaire passe) :
// on n'y redemande pas le mot de passe du site. Les autres adresses (publiques) gardent le mot de passe,
// et la page /ami reste ouverte aux amis. Vérification : `curl -sI https://appbible-me-12636d8e.vercel.app`
// doit renvoyer vers vercel.com/sso-api ; sinon, retirer l'adresse de cette liste.
const HOTES_PROTEGES_PAR_VERCEL = ['appbible-me-12636d8e.vercel.app'];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (HOTES_PROTEGES_PAR_VERCEL.includes(request.headers.get('host'))) {
    return NextResponse.next();
  }

  if (pathname === '/login' || pathname.startsWith('/api/login') || pathname === '/ami' || pathname.startsWith('/api/sections')) {
    return NextResponse.next();
  }

  const auth = request.cookies.get('auth')?.value;
  if (auth && auth === process.env.SITE_PASSWORD) {
    return NextResponse.next();
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = '/login';
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
