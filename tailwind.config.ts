import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#0A0B0D',
        'bg-surface': '#101216',
        'bg-elevated': '#16191F',
        'bg-raised': '#1C2028',
        'border-subtle': 'rgba(255,255,255,0.06)',
        'border-default': 'rgba(255,255,255,0.10)',
        'border-strong': 'rgba(255,255,255,0.18)',
        'fg-primary': '#F0F2F5',
        'fg-secondary': '#9BA3AF',
        'fg-muted': '#5E6673',
        'accent': '#00E5FF',
        'accent-dim': 'rgba(0, 229, 255, 0.15)',
        'accent-glow': 'rgba(0, 229, 255, 0.35)',
        'success': '#10D9A0',
        'warning': '#F5A623',
        'danger': '#FF5862',
        'brand-purple': '#A78BFA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.03em',
        tighter: '-0.025em',
      },
    },
  },
  plugins: [],
};

export default config;
