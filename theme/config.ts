import { ThemeConfig,ColorScale } from "./types"
export const lightTheme: ThemeConfig = {
  meta: {
    name: "light",
    version: 1,
  },

  colors: {
    neutral: {
      50: "#fafafa",
      100: "#f4f4f5",
      200: "#e4e4e7",
      300: "#d4d4d8",
      400: "#a1a1aa",
      500: "#71717a",
      600: "#52525b",
      700: "#3f3f46",
      800: "#27272a",
      900: "#18181b",
    },
    primary: { /* ... */ } as ColorScale,
    secondary: { /* ... */ } as ColorScale,
    success: { /* ... */ } as ColorScale,
    warning: { /* ... */ } as ColorScale,
    danger: { /* ... */ } as ColorScale,
  },

  semantic: {
    background: {
      base: "#ffffff",
      subtle: "#fafafa",
      elevated: "#ffffff",
    },
    foreground: {
      base: "#18181b",
      muted: "#52525b",
      subtle: "#71717a",
    },
    border: {
      base: "#e4e4e7",
      strong: "#d4d4d8",
      subtle: "#f4f4f5",
    },
    action: {
      primary: "#2563eb",
      primaryHover: "#1d4ed8",
      secondary: "#e4e4e7",
      destructive: "#dc2626",
    },
    state: {
      success: "#16a34a",
      warning: "#d97706",
      error: "#dc2626",
      info: "#2563eb",
    },
  },

  typography: {
    font: {
      body: {
        family: "Inter, sans-serif",
        weight: {
          regular: 400,
          medium: 500,
          semibold: 600,
          bold: 700,
        },
      },
      heading: {
        family: "Inter, sans-serif",
        weight: {
          regular: 500,
          medium: 600,
          semibold: 700,
          bold: 800,
        },
      },
      mono: {
        family: "JetBrains Mono, monospace",
        weight: {
          regular: 400,
          medium: 500,
          semibold: 600,
          bold: 700,
        },
      },
    },
    size: {
      xs: "12px",
      sm: "14px",
      md: "16px",
      lg: "18px",
      xl: "20px",
      "2xl": "24px",
      "3xl": "30px",
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  layout: {
    spacing: {
      0: "0px",
      1: "4px",
      2: "8px",
      3: "12px",
      4: "16px",
      6: "24px",
      8: "32px",
      12: "48px",
      16: "64px",
    },
    radius: {
      none: "0px",
      sm: "4px",
      md: "8px",
      lg: "12px",
      xl: "16px",
      full: "9999px",
    },
    shadow: {
      sm: "0 1px 2px rgba(0,0,0,0.05)",
      md: "0 4px 6px rgba(0,0,0,0.1)",
      lg: "0 10px 15px rgba(0,0,0,0.15)",
      xl: "0 20px 25px rgba(0,0,0,0.2)",
    },
  },

  motion: {
    duration: {
      fast: "150ms",
      normal: "250ms",
      slow: "400ms",
    },
    easing: {
      standard: "cubic-bezier(0.2, 0, 0, 1)",
      emphasized: "cubic-bezier(0.4, 0, 0, 1)",
    },
  },
}
