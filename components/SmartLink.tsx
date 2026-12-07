import Link from 'next/link';
import type { ComponentProps } from 'react';
import { isExternal } from '@/lib/site';

type Props = Omit<ComponentProps<'a'>, 'href'> & { href: string };

/** Uses next/link for in-app routes and a plain anchor for other subdomains. */
export function SmartLink({ href, children, ...rest }: Props) {
  if (isExternal(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
