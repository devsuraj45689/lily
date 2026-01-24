import { themeToCssVars } from "./css-vars"
import { ThemeConfig } from "./types"

export function applyThemeToDom(
  theme: ThemeConfig,
  target: HTMLElement = document.documentElement
) {
  const vars = themeToCssVars(theme)

  for (const [key, value] of Object.entries(vars)) {
    target.style.setProperty(key, value)
  }
}

export function resetTheme(target: HTMLElement = document.documentElement) {
  target.removeAttribute("style")
}