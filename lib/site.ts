export type CompanySlug = 'crestlynk' | 'pulsecrest';

const ROOT = process.env.NEXT_PUBLIC_ROOT_DOMAIN || '';
const proto = ROOT.startsWith('localhost') ? 'http' : 'https';

/** Absolute URL of a subsidiary site (falls back to a path in local dev). */
export function companyUrl(slug: CompanySlug): string {
  return ROOT ? `${proto}://${slug}.${ROOT}` : `/${slug}`;
}

/** URL on the main group site. */
export function groupUrl(path = '/'): string {
  return ROOT ? `${proto}://${ROOT}${path}` : path;
}

export const isExternal = (url: string) => /^https?:\/\//.test(url);
export const rootDomain = ROOT;
