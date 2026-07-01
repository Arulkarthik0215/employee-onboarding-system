import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb', // Blue-600
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        background: '#f3f4f6', // Gray-100
        card: '#ffffff', // White
        border: '#e5e7eb', // Gray-200
        success: '#10b981', // Green
        error: '#ef4444', // Red
      },
      boxShadow: {
        'lg-soft': '0 10px 25px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
        'xl-soft': '0 20px 30px -10px rgba(37, 99, 235, 0.08)',
      },
      borderRadius: {
        xl: '0.75rem', // rounded-xl
      },
    },
  },
  plugins: [],
};

export default config;
