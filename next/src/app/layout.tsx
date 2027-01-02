import type { Metadata } from 'next';
import { Intel_One_Mono, Orbitron } from 'next/font/google';
import { ColorSchemeScript } from '@mantine/core';
import '@mantine/core/styles.css';
import './globals.css';
import { COLOR_SCHEME_KEY, site } from '@/config/site';
import { lightFallbackCss } from '@/theme/theme';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { SkipLink } from '@/components/SkipLink';
import { Providers } from './providers';

const orbitron = Orbitron({ subsets: ['latin'], weight: '600', variable: '--font-orbitron', display: 'swap' });
const intelOneMono = Intel_One_Mono({
  subsets: ['latin'],
  weight: '600',
  variable: '--font-intel-one-mono',
  adjustFontFallback: false,
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${intelOneMono.variable}`} suppressHydrationWarning>
      <head>
        <style>{lightFallbackCss}</style>
        <ColorSchemeScript defaultColorScheme="auto" localStorageKey={COLOR_SCHEME_KEY} />
      </head>
      <body>
        <Providers>
          <SkipLink />
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
