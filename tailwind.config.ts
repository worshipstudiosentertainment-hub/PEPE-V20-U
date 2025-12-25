import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Sora', 'sans-serif'],
        headline: ['Syne', 'sans-serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'cinematic-glow-pulse': {
          '0%, 100%': {
            'box-shadow': '0 0 20px 2px hsl(var(--primary) / 0.4), 0 0 50px 10px hsl(var(--primary) / 0.2), inset 0 0 15px 0px hsl(var(--primary) / 0.2)',
          },
          '50%': {
            'box-shadow': '0 0 30px 5px hsl(var(--primary) / 0.6), 0 0 70px 15px hsl(var(--primary) / 0.3), inset 0 0 20px 2px hsl(var(--primary) / 0.3)',
          },
        },
        'logo-glow-pulse': {
          '0%, 100%': {
            filter: 'drop-shadow(0 0 8px hsl(var(--primary) / 0.6))',
          },
          '50%': {
            filter: 'drop-shadow(0 0 16px hsl(var(--primary) / 0.8))',
          }
        },
        'cta-glow-pulse': {
          '0%, 100%': {
            'box-shadow': '0 0 15px 2px hsl(var(--primary) / 0.5), 0 0 30px 5px hsl(var(--primary) / 0.3), inset 0 0 10px 0px hsl(var(--primary) / 0.4)',
          },
          '50%': {
            'box-shadow': '0 0 25px 5px hsl(var(--primary) / 0.7), 0 0 50px 10px hsl(var(--primary) / 0.5), inset 0 0 15px 2px hsl(var(--primary) / 0.5)',
          }
        },
        'cta-flare': {
          '0%, 100%': { transform: 'translate(-50%, -50%) scale(0)', opacity: '0' },
          '50%': { transform: 'translate(-50%, -50%) scale(1)', opacity: '1' },
          '80%': { transform: 'translate(-50%, -50%) scale(1)', opacity: '0' },
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'cinematic-glow-pulse': 'cinematic-glow-pulse 6s ease-in-out infinite',
        'logo-glow-pulse': 'logo-glow-pulse 5s ease-in-out infinite',
        'cta-glow-pulse': 'cta-glow-pulse 4s ease-in-out infinite',
        'cta-flare': 'cta-flare 4s ease-in-out infinite'
      },
      backgroundImage: {
        'grid-cyan': "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid-cyan': "40px 40px",
      }
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
