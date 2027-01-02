import { createTheme, type CSSVariablesResolver, type MantineColorsTuple } from '@mantine/core';
import { darkTokens, lightTokens } from './tokens';

// Shade 3 is the dark theme primary (#d8c9a8) and shade 8 the light one (#7a5c14).
const gold: MantineColorsTuple = [
  '#faf7f0',
  '#f1ebdc',
  '#e6dcc3',
  '#d8c9a8',
  '#c2ae85',
  '#a88f55',
  '#94762f',
  '#8a6a1f',
  '#7a5c14',
  '#5f4710',
];

export const theme = createTheme({
  primaryColor: 'gold',
  primaryShade: { light: 8, dark: 3 },
  colors: { gold },
  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  fontFamilyMonospace: "Monaco, Menlo, 'Courier New', monospace",
  headings: { fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" },
  defaultRadius: 'sm',
  respectReducedMotion: true,
  // sm matches the 768px cutoff the Hugo styles use.
  breakpoints: { xs: '36em', sm: '48em', md: '62em', lg: '75em', xl: '90em' },
});

const lightVariables = {
  ...lightTokens,
  '--mantine-color-body': lightTokens['--bg-primary'],
  '--mantine-color-text': lightTokens['--text-primary'],
};

// The root element has no color scheme attribute until the inline script or Mantine sets one, and the server
// never renders it. Dark in the base block is the no-JS default; this gives a light OS the light tokens in that
// state, as the Hugo site did, and also covers blocked storage. A saved or set choice always carries the attribute.
export const lightFallbackCss = `@media (prefers-color-scheme: light){:root:not([data-mantine-color-scheme]){${Object.entries(lightVariables)
  .map(([name, value]) => `${name}:${value}`)
  .join(';')}}}`;

// Dark sits in the base block so a visitor without JavaScript still gets the default look.
export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: { ...darkTokens, '--transition': 'all 0.3s ease' },
  light: lightVariables,
  dark: {
    ...darkTokens,
    '--mantine-color-body': darkTokens['--bg-primary'],
    '--mantine-color-text': darkTokens['--text-primary'],
  },
});
