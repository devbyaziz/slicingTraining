/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      // ========================================
      // 1. COLORS - Ekstrak dari Figma
      // ========================================
      colors: {
        // Semantic colors dengan CSS variables (support dark mode)
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',

        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },

        // Status colors dengan CSS variables
        success: {
          DEFAULT: 'hsl(var(--success))',
          foreground: 'hsl(var(--success-foreground))',
        },
        warning: {
          DEFAULT: 'hsl(var(--warning))',
          foreground: 'hsl(var(--warning-foreground))',
        },
        info: {
          DEFAULT: 'hsl(var(--info))',
          foreground: 'hsl(var(--info-foreground))',
        },

        // Brand colors - Warna identitas brand/project
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9', // Primary brand color
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        // Neutral colors - Abu-abu untuk text, borders, backgrounds
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },

        // Button variant colors - Untuk button primary, danger, success, dll
        button: {
          // Primary button (brand color)
          primary: {
            DEFAULT: '#0ea5e9', // brand-500
            hover: '#0284c7', // brand-600
            active: '#0369a1', // brand-700
            text: '#ffffff',
          },
          // Secondary button (neutral)
          secondary: {
            DEFAULT: '#f5f5f5', // neutral-100
            hover: '#e5e5e5', // neutral-200
            active: '#d4d4d4', // neutral-300
            text: '#171717', // neutral-900
          },
          // Danger/Destructive button
          danger: {
            DEFAULT: '#ef4444', // red-500
            hover: '#dc2626', // red-600
            active: '#b91c1c', // red-700
            text: '#ffffff',
          },
          // Success button
          success: {
            DEFAULT: '#10b981', // green-500
            hover: '#059669', // green-600
            active: '#047857', // green-700
            text: '#ffffff',
          },
          // Warning button
          warning: {
            DEFAULT: '#f59e0b', // amber-500
            hover: '#d97706', // amber-600
            active: '#b45309', // amber-700
            text: '#ffffff',
          },
          // Info button
          info: {
            DEFAULT: '#3b82f6', // blue-500
            hover: '#2563eb', // blue-600
            active: '#1d4ed8', // blue-700
            text: '#ffffff',
          },
          // Outline button
          outline: {
            DEFAULT: 'transparent',
            hover: '#f0f9ff', // brand-50
            active: '#e0f2fe', // brand-100
            border: '#0ea5e9', // brand-500
            text: '#0ea5e9', // brand-500
          },
          // Ghost button
          ghost: {
            DEFAULT: 'transparent',
            hover: '#f5f5f5', // neutral-100
            active: '#e5e5e5', // neutral-200
            text: '#171717', // neutral-900
          },
        },
      },

      // ========================================
      // 2. SPACING - Grid system untuk layout
      // ========================================
      spacing: {
        4.5: '1.125rem', // 18px - Small spacing
        18: '4.5rem', // 72px - Section spacing
        22: '5.5rem', // 88px - Large section spacing
        112: '28rem', // 448px - Container max-width
        128: '32rem', // 512px - Large container
        section: '5rem', // 80px - Standard section padding
        'section-sm': '3rem', // 48px - Small section padding
        'section-lg': '7rem', // 112px - Large section padding
      },

      // ========================================
      // 3. TYPOGRAPHY - Font system
      // ========================================
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }], // 10px
        xs: ['0.75rem', { lineHeight: '1rem' }], // 12px
        sm: ['0.875rem', { lineHeight: '1.25rem' }], // 14px
        base: ['1rem', { lineHeight: '1.5rem' }], // 16px
        lg: ['1.125rem', { lineHeight: '1.75rem' }], // 18px
        xl: ['1.25rem', { lineHeight: '1.75rem' }], // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }], // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }], // 36px
        '5xl': ['3rem', { lineHeight: '3.5rem' }], // 48px
        '6xl': ['3.75rem', { lineHeight: '1' }], // 60px
        '7xl': ['4.5rem', { lineHeight: '1' }], // 72px
        // Semantic text sizes
        'display-lg': [
          '4.5rem',
          { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.02em' },
        ],
        'display-md': [
          '3.75rem',
          { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.02em' },
        ],
        'display-sm': ['3rem', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.01em' }],
        'heading-1': ['2.25rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-2': ['1.875rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-3': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
        'heading-4': ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        body: ['1rem', { lineHeight: '1.625' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        caption: ['0.75rem', { lineHeight: '1.5', fontWeight: '500' }],
      },
      fontWeight: {
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
      },
      lineHeight: {
        none: '1',
        tight: '1.2', // Untuk heading/display
        snug: '1.375',
        normal: '1.5', // Untuk body text
        relaxed: '1.625',
        loose: '1.75', // Untuk paragraph panjang
      },
      letterSpacing: {
        tighter: '-0.05em', // Display text besar
        tight: '-0.02em', // Heading
        normal: '0',
        wide: '0.02em', // Body text
        wider: '0.05em', // Button/label
        widest: '0.1em', // Uppercase labels
      },

      // ========================================
      // 4. BORDER RADIUS - Rounded corners
      // ========================================
      borderRadius: {
        none: '0',
        sm: 'calc(var(--radius) - 4px)', // 4px - Small elements
        DEFAULT: 'calc(var(--radius) - 2px)', // 6px - Default
        md: 'var(--radius)', // 8px - Cards, inputs
        lg: 'calc(var(--radius) + 2px)', // 10px - Large cards
        xl: 'calc(var(--radius) + 4px)', // 12px - Modal, dialog
        '2xl': 'calc(var(--radius) + 8px)', // 16px - Hero sections
        '3xl': 'calc(var(--radius) + 12px)', // 20px - Large containers
        full: '9999px', // Pills, avatars
        button: '8px',
        card: '12px',
        input: '6px',
        modal: '16px',
      },

      // ========================================
      // 5. SHADOWS - Elevation system
      // ========================================
      boxShadow: {
        xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
        DEFAULT: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
        md: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        lg: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        xl: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
        none: 'none',
        // Semantic shadows
        soft: '0 2px 8px rgba(0, 0, 0, 0.08)',
        medium: '0 4px 12px rgba(0, 0, 0, 0.12)',
        strong: '0 8px 24px rgba(0, 0, 0, 0.16)',
        card: '0 2px 8px rgba(0, 0, 0, 0.1)',
        button: '0 1px 3px rgba(0, 0, 0, 0.12)',
        'button-hover': '0 4px 12px rgba(0, 0, 0, 0.15)',
        dropdown: '0 10px 40px rgba(0, 0, 0, 0.12)',
        modal: '0 25px 50px rgba(0, 0, 0, 0.2)',
      },

      // ========================================
      // 6. OPACITY - Transparansi elements
      // ========================================
      opacity: {
        0: '0',
        5: '0.05',
        10: '0.1',
        20: '0.2',
        30: '0.3',
        40: '0.4',
        50: '0.5',
        60: '0.6',
        70: '0.7',
        80: '0.8',
        90: '0.9',
        100: '1',
        // Semantic opacity
        disabled: '0.5',
        hover: '0.8',
        overlay: '0.6',
        'backdrop-dark': '0.7',
        'backdrop-light': '0.3',
      },

      // ========================================
      // 7. BACKDROP BLUR - Glass effect
      // ========================================
      backdropBlur: {
        none: '0',
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '40px',
        '3xl': '64px',
        // Semantic blur
        glass: '12px', // Glass morphism effect
        overlay: '8px', // Modal/dialog backdrop
        navbar: '16px', // Sticky navbar
      },

      // ========================================
      // 8. ASPECT RATIO - Image/video ratios
      // ========================================
      aspectRatio: {
        auto: 'auto',
        square: '1 / 1',
        video: '16 / 9',
        wide: '21 / 9',
        portrait: '3 / 4',
        photo: '4 / 3',
        ultrawide: '18 / 5',
      },

      // ========================================
      // 9. GRID COLUMNS - Layout grid
      // ========================================
      gridTemplateColumns: {
        // Auto-fit & auto-fill
        'auto-fit-xs': 'repeat(auto-fit, minmax(200px, 1fr))',
        'auto-fit-sm': 'repeat(auto-fit, minmax(250px, 1fr))',
        'auto-fit': 'repeat(auto-fit, minmax(280px, 1fr))',
        'auto-fit-lg': 'repeat(auto-fit, minmax(320px, 1fr))',
        'auto-fill-xs': 'repeat(auto-fill, minmax(200px, 1fr))',
        'auto-fill-sm': 'repeat(auto-fill, minmax(250px, 1fr))',
        'auto-fill': 'repeat(auto-fill, minmax(280px, 1fr))',
        'auto-fill-lg': 'repeat(auto-fill, minmax(320px, 1fr))',
      },

      // ========================================
      // 10. BREAKPOINTS - Responsive breakpoints
      // ========================================
      screens: {
        xs: '475px', // Extra small devices
        sm: '640px', // Small devices (landscape phones)
        md: '768px', // Medium devices (tablets)
        lg: '1024px', // Large devices (laptops)
        xl: '1280px', // Extra large devices (desktops)
        '2xl': '1536px', // 2X large devices (large desktops)
        tablet: '768px',
        laptop: '1024px',
        desktop: '1280px',
      },

      // ========================================
      // 11. Z-INDEX - Layer hierarchy
      // ========================================
      zIndex: {
        dropdown: '1000',
        sticky: '1020',
        fixed: '1030',
        'modal-backdrop': '1040',
        modal: '1050',
        popover: '1060',
        tooltip: '1070',
      },

      // ========================================
      // 12. MAX WIDTH - Container sizes
      // ========================================
      maxWidth: {
        xs: '20rem', // 320px
        sm: '24rem', // 384px
        md: '28rem', // 448px
        lg: '32rem', // 512px
        xl: '36rem', // 576px
        '2xl': '42rem', // 672px
        '3xl': '48rem', // 768px
        '4xl': '56rem', // 896px
        '5xl': '64rem', // 1024px
        '6xl': '72rem', // 1152px
        '7xl': '80rem', // 1280px
        '8xl': '88rem', // 1408px
        '9xl': '96rem', // 1536px
        prose: '65ch', // For readable text content
        screen: '100vw',
      },

      // ========================================
      // 13. ANIMATIONS - Motion design
      // ========================================
      keyframes: {
        // Accordion
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        // Fade
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        // Slide
        'slide-in-up': {
          from: { transform: 'translateY(10px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-in-down': {
          from: { transform: 'translateY(-10px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-in-left': {
          from: { transform: 'translateX(-10px)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(10px)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        // Scale
        'scale-in': {
          from: { transform: 'scale(0.95)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        // Spin
        spin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        // Pulse
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        // Bounce
        bounce: {
          '0%, 100%': {
            transform: 'translateY(-25%)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
          },
          '50%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
          },
        },
      },
      animation: {
        // Accordion
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        // Fade
        'fade-in': 'fade-in 0.2s ease-out',
        'fade-out': 'fade-out 0.2s ease-out',
        // Slide
        'slide-in-up': 'slide-in-up 0.3s ease-out',
        'slide-in-down': 'slide-in-down 0.3s ease-out',
        'slide-in-left': 'slide-in-left 0.3s ease-out',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        // Scale
        'scale-in': 'scale-in 0.2s ease-out',
        // Others
        spin: 'spin 1s linear infinite',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        bounce: 'bounce 1s infinite',
      },
      // Animation timing
      transitionDuration: {
        fast: '150ms',
        base: '200ms',
        slow: '300ms',
        slower: '500ms',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
