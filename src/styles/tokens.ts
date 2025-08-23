export const tokens = {
  colors: {
    red: '#E63946',
    gold: '#D4AF37', 
    black: '#1D1D1D',
    gray: '#6C757D',
    white: '#FFFFFF',
  },
  typography: {
    fontFamily: {
      primary: 'Inter, system-ui, -apple-system, sans-serif',
      secondary: 'Poppins, system-ui, -apple-system, sans-serif',
    },
    fontSize: {
      h1: '40px',
      h2: '28px',
      body: '16px',
    },
    lineHeight: {
      h1: '48px',
      h2: '36px', 
      body: '24px',
    },
  },
  spacing: [4, 8, 12, 16, 20, 24, 32, 40],
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '20px',
  },
  shadow: {
    card: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  },
} as const;

export type Tokens = typeof tokens;

