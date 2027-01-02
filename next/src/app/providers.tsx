'use client';

import { localStorageColorSchemeManager, MantineProvider } from '@mantine/core';
import { COLOR_SCHEME_KEY } from '@/config/site';
import { cssVariablesResolver, theme } from '@/theme/theme';

const colorSchemeManager = localStorageColorSchemeManager({ key: COLOR_SCHEME_KEY });

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MantineProvider
      theme={theme}
      cssVariablesResolver={cssVariablesResolver}
      colorSchemeManager={colorSchemeManager}
      defaultColorScheme="auto"
    >
      {children}
    </MantineProvider>
  );
}
