import { createTheme } from '@mantine/core';
import { colors, colorConfig } from './color';
import { spacing, radius, defaultRadius } from './spacing';
import { shadows } from './shadows';

export const themeMantine = createTheme({
  primaryColor: colorConfig.primaryColor,
  colors,

  fontFamily:
    'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
  fontFamilyMonospace: 'ui-monospace, SFMono-Regular, Menlo, Monaco, "Roboto Mono", monospace',

  headings: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto',
    sizes: {
      h1: { fontSize: '34px', lineHeight: '1.2' },
      h2: { fontSize: '28px', lineHeight: '1.25' },
      h3: { fontSize: '22px', lineHeight: '1.3' },
      h4: { fontSize: '18px', lineHeight: '1.35' },
    },
  },

  fontSizes: {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '20px',
  },

  lineHeights: {
    xs: '1.2',
    sm: '1.25',
    md: '1.5',
    lg: '1.6',
    xl: '1.6',
  },

  defaultRadius,
  radius,
  spacing,

  shadows,

  black: colorConfig.black,
  white: colorConfig.white,

  components: {},

  other: {},

  // Global styles and activeStyles are applied via MantineProvider props

  // Accessibility and scale
  // Keep numeric tokens centralized; avoid hardcoding colors here.
  autoContrast: true,
  luminanceThreshold: 0.5,

  scale: 1,
});

export * from './color';
export * from './spacing';
export * from './shadows';
