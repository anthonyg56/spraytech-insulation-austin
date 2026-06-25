export const themeConfig = {
  colors: {
    // Green theme for spray foam insulation (energy efficiency, eco-friendly)
    primary: {
      DEFAULT: 'oklch(0.55 0.18 145)',
      foreground: 'oklch(0.98 0 0)',
    },
    secondary: {
      DEFAULT: 'oklch(0.40 0.12 200)',
      foreground: 'oklch(0.98 0 0)',
    },
    accent: {
      DEFAULT: 'oklch(0.75 0.20 130)',
      foreground: 'oklch(0.20 0 0)',
    },
  },
  fonts: {
    heading: 'var(--font-poppins)',
    body: 'var(--font-inter)',
  },
  borderRadius: {
    DEFAULT: '0.5rem',
    lg: '0.75rem',
    full: '9999px',
  },
};

export type ThemeConfig = typeof themeConfig;
