// theme/types.ts

export type ColorScale = {
  50: string
  100: string
  200: string
  300: string
  400: string
  500: string
  600: string
  700: string
  800: string
  900: string
}

export type ThemeColors = {
  neutral: ColorScale
  primary: ColorScale
  secondary: ColorScale
  success: ColorScale
  warning: ColorScale
  danger: ColorScale
}


export type SemanticColors = {
  background: {
    base: string
    subtle: string
    elevated: string
  }
  foreground: {
    base: string
    muted: string
    subtle: string
  }
  border: {
    base: string
    strong: string
    subtle: string
  }
  action: {
    primary: string
    primaryHover: string
    secondary: string
    destructive: string
  }
  state: {
    success: string
    warning: string
    error: string
    info: string
  }
}

export type FontDefinition = {
  family: string
  weight: {
    regular: number
    medium: number
    semibold: number
    bold: number
  }
}

export type TypographyScale = {
  xs: string
  sm: string
  md: string
  lg: string
  xl: string
  "2xl": string
  "3xl": string
}

export type ThemeTypography = {
  font: {
    body: FontDefinition
    heading: FontDefinition
    mono: FontDefinition
  }
  size: TypographyScale
  lineHeight: {
    tight: number
    normal: number
    relaxed: number
  }
}

export type ThemeLayout = {
  spacing: {
    0: string
    1: string
    2: string
    3: string
    4: string
    6: string
    8: string
    12: string
    16: string
  }
  radius: {
    none: string
    sm: string
    md: string
    lg: string
    xl: string
    full: string
  }
  shadow: {
    sm: string
    md: string
    lg: string
    xl: string
  }
}

export type ThemeMotion = {
  duration: {
    fast: string
    normal: string
    slow: string
  }
  easing: {
    standard: string
    emphasized: string
  }
}


export interface ThemeConfig {
  meta: {
    name: string
    version: number
    author?: string
  }

  colors: ThemeColors
  semantic: SemanticColors
  typography: ThemeTypography
  layout: ThemeLayout
  motion: ThemeMotion
}

