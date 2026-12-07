import { NextResponse, type NextRequest } from 'next/server';

const ROOT = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || '').split(':')[0].trim().toLowerCase();

/**
 * One deployment serves all three sites.
 * crestlynk.<root> and pulsecrest.<root> show their company page at "/".
 */
export function middleware(req: NextRequest) {
  try {
    if (!ROOT) return NextResponse.next();

    const host = (req.headers.get('host') || '').split(':')[0].toLowerCase();
    if (!host.endsWith(`.${ROOT}`)) return NextResponse.next();

    const sub = host.slice(0, -(ROOT.length + 1));
    if ((sub === 'crestlynk' || sub === 'pulsecrest') && req.nextUrl.pathname === '/') {
      const url = req.nextUrl.clone();
      url.pathname = `/${sub}`;
      return NextResponse.rewrite(url);
    }

    return NextResponse.next();
  } catch {
    return NextResponse.next();
  }
}

export const config = { matcher: ['/((?!_next|api|.*\\..*).*)'] };
