'use client';

import Link from 'next/link';
import { Button } from '@mantine/core';

type ButtonLinkProps = {
  href: string;
  variant?: 'filled' | 'outline';
  className?: string;
  children: React.ReactNode;
};

// A function such as Link cannot be passed as a prop from a server component to a client component, so the pairing lives here.
export function ButtonLink({ href, variant = 'filled', className, children }: ButtonLinkProps) {
  return (
    <Button component={Link} href={href} variant={variant} classNames={{ root: className }}>
      {children}
    </Button>
  );
}
