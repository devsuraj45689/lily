import { lightTheme } from "@/theme/config"
import { resolveTheme } from "@/theme/resolve"
import { customizationToOverride } from "@/theme/adapter"
import { themeToCssVars } from "@/theme/css-vars"

export function getThemeScript() {
  return `
(function () {
  try {
    const raw = localStorage.getItem("theme-state");
    if (!raw) return;

    const state = JSON.parse(raw);

    const baseTheme = ${JSON.stringify(lightTheme)};
    const override = (${customizationToOverride.toString()})(state.customization);
    const resolved = (${resolveTheme.toString()})(baseTheme, override);
    const vars = (${themeToCssVars.toString()})(resolved);

    const root = document.documentElement;
    for (var key in vars) {
      root.style.setProperty(key, vars[key]);
    }
  } catch (e) {
    console.warn("Theme bootstrap failed", e);
  }
})();
`
}
