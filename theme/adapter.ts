// theme/adapter.ts
import { ThemeCustomization } from "./customization"
import { ThemeOverride } from "./override"

export function customizationToOverride(
  customization: ThemeCustomization
): ThemeOverride {
  const override: ThemeOverride = {}

  if (customization.colors?.background) {
    override.semantic = {
      ...override.semantic,
      background: {
        base: customization.colors.background,
      },
    }
  }

  if (customization.colors?.primary) {
    override.semantic = {
      ...override.semantic,
      action: {
        primary: customization.colors.primary,
      },
    }
  }

  if (customization.typography?.baseFontSize) {
    override.typography = {
      ...override.typography,
      size: {
        md: `${customization.typography.baseFontSize}px`,
      },
    }
  }

  if (customization.typography?.fontFamily) {
    const fontMap = {
      inter: "Inter, sans-serif",
      roboto: "Roboto, sans-serif",
      system: "system-ui, sans-serif",
    }

    override.typography = {
      ...override.typography,
      font: {
        body: {
          family: fontMap[customization.typography.fontFamily],
        } as any,
      },
    }
  }

  if (customization.layout?.radiusScale) {
    const radiusMap = {
      none: "0px",
      soft: "6px",
      rounded: "12px",
    }

    override.layout = {
      ...override.layout,
      radius: {
        md: radiusMap[customization.layout.radiusScale],
        lg: radiusMap[customization.layout.radiusScale],
      },
    }
  }

  return override
}
