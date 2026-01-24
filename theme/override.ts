// theme/override.ts
import { ThemeConfig } from "./types"

export type ThemeOverride = Partial<{
  semantic: Partial<ThemeConfig["semantic"]>
  typography: Partial<ThemeConfig["typography"]>
  layout: Partial<ThemeConfig["layout"]>
}>