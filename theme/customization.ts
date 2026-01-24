// theme/customization.ts

export interface StoredCustomization {
  version: number
  data: ThemeCustomization
}

export type ThemeCustomization = {
  colors: {
    primary?: string
    background?: string
    foreground?: string
  }

  typography: {
    fontFamily?: "inter" | "roboto" | "system"
    baseFontSize?: number // px
  }

  layout: {
    radiusScale?: "none" | "soft" | "rounded"
    density?: "compact" | "comfortable" | "spacious"
  }
}