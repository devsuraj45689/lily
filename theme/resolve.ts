// theme/resolve.ts
import { ThemeConfig } from "./types"
import { ThemeOverride } from "./override"
import { mergeTheme } from "./merge"

export function resolveTheme(
  baseTheme: ThemeConfig,
  override?: ThemeOverride
): ThemeConfig {
  return mergeTheme(baseTheme, override)
}
