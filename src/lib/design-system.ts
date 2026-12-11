/**
 * Design System - Centralized design tokens for the portfolio
 * Ensures consistency across all components and pages
 * Matches the reference HTML design specification
 */

export const colors = {
  // Primary brand colors
  primary: {
    50: '#eef8ff',
    100: '#d6efff',
    200: '#addfff',
    300: '#7cc4ff',
    400: '#4a9eff',
    500: '#1878f0',
    600: '#0058d4',
    700: '#0043a6',
    800: '#003582',
    900: '#002d6b',
    950: '#00173d',
  },
  // Surface colors (light mode)
  surface: '#ffffff',
  'on-surface': '#0f172a',
  'on-surface-muted': '#475569',
  'surface-secondary': '#f8fafc',
  'surface-highlight': '#f1f5f9',
  border: '#e2e8f0',
  'border-strong': '#cbd5e1',
  // Semantic colors
  accent: '#1878f0',
  'accent-hover': '#0058d4',
  success: '#059669',
  warning: '#d97706',
  error: '#dc2626',
  // Chart colors
  chart: {
    1: '#1878f0',
    2: '#059669',
    3: '#d97706',
    4: '#dc2626',
    5: '#7c3aed',
    6: '#0891b2',
  },
  // Dark mode surfaces (applied via .dark class)
  dark: {
    surface: '#0f172a',
    'on-surface': '#f8fafc',
    'on-surface-muted': '#94a3b8',
    'surface-secondary': '#1e293b',
    'surface-highlight': '#334155',
    border: '#334155',
    'border-strong': '#475569',
    accent: '#4a9eff',
    'accent-hover': '#7cc4ff',
    success: '#34d399',
    warning: '#fbbf24',
    error: '#f87171',
  },
} as const;

export const typography = {
  fontFamilies: {
    display: '"Syne", system-ui, sans-serif',
    body: '"DM Sans", system-ui, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
  },
  fontSizes: {
    // Display
    'display-xl': 'clamp(3rem, 5vw + 1rem, 5rem)',
    'display-lg': 'clamp(2.5rem, 4vw + 1rem, 4rem)',
    'display-md': 'clamp(2rem, 3vw + 1rem, 3rem)',
    'display-sm': 'clamp(1.75rem, 2.5vw + 1rem, 2.5rem)',
    'display-xs': 'clamp(1.5rem, 2vw + 1rem, 2rem)',
    // Heading
    'heading-xl': 'clamp(1.75rem, 2vw + 1rem, 2.5rem)',
    'heading-lg': 'clamp(1.5rem, 1.5vw + 1rem, 2rem)',
    'heading-md': 'clamp(1.25rem, 1vw + 1rem, 1.5rem)',
    'heading-sm': 'clamp(1.125rem, 0.75vw + 1rem, 1.25rem)',
    'heading-xs': 'clamp(1rem, 0.5vw + 1rem, 1.125rem)',
    // Body
    'body-xl': 'clamp(1.125rem, 0.5vw + 1rem, 1.25rem)',
    'body-lg': 'clamp(1rem, 0.25vw + 1rem, 1.125rem)',
    'body-md': '1rem',
    'body-sm': '0.875rem',
    'body-xs': '0.8125rem',
    // Label
    'label-lg': '0.875rem',
    'label-md': '0.8125rem',
    'label-sm': '0.75rem',
    // Caption
    caption: '0.6875rem',
  },
  fontWeights: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  lineHeights: {
    tight: '1.1',
    snug: '1.25',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },
  letterSpacings: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
} as const;

export const spacing = {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  7: '1.75rem',   // 28px
  8: '2rem',      // 32px
  9: '2.25rem',   // 36px
  10: '2.5rem',   // 40px
  12: '3rem',     // 48px
  14: '3.5rem',   // 56px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
  24: '6rem',     // 96px
  28: '7rem',     // 112px
  32: '8rem',     // 128px
  36: '9rem',     // 144px
  40: '10rem',    // 160px
  44: '11rem',    // 176px
  48: '12rem',    // 192px
  // Gutter scale
  'gutter-sm': '1rem',
  'gutter-md': '1.5rem',
  'gutter-lg': '2rem',
  'gutter-xl': '3rem',
  // Section scale
  'section-sm': '3rem',
  'section-md': '5rem',
  'section-lg': '7rem',
  'section-xl': '9rem',
  'section-2xl': '12rem',
  // Container scale
  'container-sm': '40rem',
  'container-md': '48rem',
  'container-lg': '64rem',
  'container-xl': '80rem',
  'container-2xl': '96rem',
} as const;

export const borderRadius = {
  none: '0',
  xs: '0.125rem',   // 2px
  sm: '0.25rem',    // 4px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  '3xl': '1.5rem',  // 24px
  '4xl': '2rem',    // 32px
  full: '9999px',
} as const;

export const shadows = {
  'elevation-1': '0 1px 2px 0 rgb(0 0 0 / 0.03), 0 1px 3px 1px rgb(0 0 0 / 0.03)',
  'elevation-2': '0 2px 4px -1px rgb(0 0 0 / 0.04), 0 4px 6px -1px rgb(0 0 0 / 0.04)',
  'elevation-3': '0 4px 8px -2px rgb(0 0 0 / 0.05), 0 8px 16px -2px rgb(0 0 0 / 0.05)',
  'elevation-4': '0 8px 16px -4px rgb(0 0 0 / 0.06), 0 16px 24px -4px rgb(0 0 0 / 0.06)',
  'elevation-5': '0 12px 24px -6px rgb(0 0 0 / 0.08), 0 24px 32px -6px rgb(0 0 0 / 0.08)',
  focus: '0 0 0 3px rgb(24 120 240 / 0.4)',
  'focus-error': '0 0 0 3px rgb(220 38 38 / 0.4)',
  'focus-success': '0 0 0 3px rgb(5 150 105 / 0.4)',
} as const;

export const transitions = {
  fast: '100ms cubic-bezier(0.4, 0, 0.2, 1)',
  base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  slower: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

export const breakpoints = {
  sm: '40rem',   // 640px
  md: '48rem',   // 768px
  lg: '64rem',   // 1024px
  xl: '80rem',   // 1280px
  '2xl': '96rem', // 1536px
} as const;

export const zIndices = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  modal: 1200,
  popover: 1300,
  tooltip: 1400,
  toast: 1500,
} as const;

export const container = {
  maxWidth: '80rem',
  padding: {
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
  },
} as const;

export const animations = {
  duration: {
    instant: '0ms',
    fast: '100ms',
    normal: '200ms',
    slow: '300ms',
    slower: '500ms',
  },
  easing: {
    linear: 'linear',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

export const designSystem = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  transitions,
  breakpoints,
  zIndices,
  container,
  animations,
} as const;

export type DesignSystem = typeof designSystem;