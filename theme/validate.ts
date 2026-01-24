// theme/validate.ts
import { ThemeCustomization } from "./customization"

export function validateCustomization(
  input: ThemeCustomization
): ThemeCustomization {
  const safe = { ...input }

  if (safe.typography?.baseFontSize) {
    safe.typography.baseFontSize = Math.min(
      18,
      Math.max(14, safe.typography.baseFontSize)
    )
  }

  return safe
}
