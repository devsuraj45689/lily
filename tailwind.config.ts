import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: "var(--theme-bg-base)",
          subtle: "var(--theme-bg-subtle)",
          elevated: "var(--theme-bg-elevated)",
        },
        fg: {
          base: "var(--theme-fg-base)",
          muted: "var(--theme-fg-muted)",
          subtle: "var(--theme-fg-subtle)",
        },
        border: {
          base: "var(--theme-border-base)",
          strong: "var(--theme-border-strong)",
          subtle: "var(--theme-border-subtle)",
        },
        action: {
          primary: "var(--theme-action-primary)",
          "primary-hover": "var(--theme-action-primary-hover)",
          secondary: "var(--theme-action-secondary)",
          destructive: "var(--theme-action-destructive)",
        },
        state: {
          success: "var(--theme-state-success)",
          warning: "var(--theme-state-warning)",
          error: "var(--theme-state-error)",
          info: "var(--theme-state-info)",
        },
      },

      borderRadius: {
        sm: "var(--theme-radius-sm)",
        md: "var(--theme-radius-md)",
        lg: "var(--theme-radius-lg)",
        xl: "var(--theme-radius-xl)",
        full: "var(--theme-radius-full)",
      },

      boxShadow: {
        sm: "var(--theme-shadow-sm)",
        md: "var(--theme-shadow-md)",
        lg: "var(--theme-shadow-lg)",
        xl: "var(--theme-shadow-xl)",
      },

      spacing: {
        1: "var(--theme-space-1)",
        2: "var(--theme-space-2)",
        3: "var(--theme-space-3)",
        4: "var(--theme-space-4)",
        6: "var(--theme-space-6)",
        8: "var(--theme-space-8)",
        12: "var(--theme-space-12)",
        16: "var(--theme-space-16)",
      },

      fontFamily: {
        body: "var(--theme-font-body-family)",
        heading: "var(--theme-font-heading-family)",
        mono: "var(--theme-font-mono-family)",
      },

      fontSize: {
        xs: "var(--theme-text-xs)",
        sm: "var(--theme-text-sm)",
        md: "var(--theme-text-md)",
        lg: "var(--theme-text-lg)",
        xl: "var(--theme-text-xl)",
        "2xl": "var(--theme-text-2xl)",
        "3xl": "var(--theme-text-3xl)",
      },

      transitionDuration: {
        fast: "var(--theme-motion-fast)",
        normal: "var(--theme-motion-normal)",
        slow: "var(--theme-motion-slow)",
      },

      transitionTimingFunction: {
        standard: "var(--theme-ease-standard)",
        emphasized: "var(--theme-ease-emphasized)",
      },
    },
  },
  plugins: [],
}

export default config
