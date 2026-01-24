// theme/css-vars.ts
import { ThemeConfig } from "./types"

export type CssVarMap = Record<string, string>

function mapColorScale(
  prefix: string,
  scale: Record<number, string>
): CssVarMap {
  return Object.entries(scale).reduce((acc, [key, value]) => {
    acc[`--theme-${prefix}-${key}`] = value
    return acc
  }, {} as CssVarMap)
}

function mapSemanticColors(semantic: ThemeConfig["semantic"]): CssVarMap {
  return {
    "--theme-bg-base": semantic.background.base,
    "--theme-bg-subtle": semantic.background.subtle,
    "--theme-bg-elevated": semantic.background.elevated,

    "--theme-fg-base": semantic.foreground.base,
    "--theme-fg-muted": semantic.foreground.muted,
    "--theme-fg-subtle": semantic.foreground.subtle,

    "--theme-border-base": semantic.border.base,
    "--theme-border-strong": semantic.border.strong,
    "--theme-border-subtle": semantic.border.subtle,

    "--theme-action-primary": semantic.action.primary,
    "--theme-action-primary-hover": semantic.action.primaryHover,
    "--theme-action-secondary": semantic.action.secondary,
    "--theme-action-destructive": semantic.action.destructive,

    "--theme-state-success": semantic.state.success,
    "--theme-state-warning": semantic.state.warning,
    "--theme-state-error": semantic.state.error,
    "--theme-state-info": semantic.state.info,
  }
}


function mapTypography(
  typography: ThemeConfig["typography"]
): CssVarMap {
  return {
    "--theme-font-body-family": typography.font.body.family,
    "--theme-font-heading-family": typography.font.heading.family,
    "--theme-font-mono-family": typography.font.mono.family,

    "--theme-font-body-regular": String(typography.font.body.weight.regular),
    "--theme-font-body-medium": String(typography.font.body.weight.medium),
    "--theme-font-body-semibold": String(typography.font.body.weight.semibold),
    "--theme-font-body-bold": String(typography.font.body.weight.bold),

    "--theme-text-xs": typography.size.xs,
    "--theme-text-sm": typography.size.sm,
    "--theme-text-md": typography.size.md,
    "--theme-text-lg": typography.size.lg,
    "--theme-text-xl": typography.size.xl,
    "--theme-text-2xl": typography.size["2xl"],
    "--theme-text-3xl": typography.size["3xl"],

    "--theme-leading-tight": String(typography.lineHeight.tight),
    "--theme-leading-normal": String(typography.lineHeight.normal),
    "--theme-leading-relaxed": String(typography.lineHeight.relaxed),
  }
}

function mapLayout(layout: ThemeConfig["layout"]): CssVarMap {
  const spacingVars = Object.entries(layout.spacing).reduce(
    (acc, [key, value]) => {
      acc[`--theme-space-${key}`] = value
      return acc
    },
    {} as CssVarMap
  )

  const radiusVars = Object.entries(layout.radius).reduce(
    (acc, [key, value]) => {
      acc[`--theme-radius-${key}`] = value
      return acc
    },
    {} as CssVarMap
  )

  const shadowVars = Object.entries(layout.shadow).reduce(
    (acc, [key, value]) => {
      acc[`--theme-shadow-${key}`] = value
      return acc
    },
    {} as CssVarMap
  )

  return { ...spacingVars, ...radiusVars, ...shadowVars }
}

function mapMotion(motion: ThemeConfig["motion"]): CssVarMap {
  return {
    "--theme-motion-fast": motion.duration.fast,
    "--theme-motion-normal": motion.duration.normal,
    "--theme-motion-slow": motion.duration.slow,

    "--theme-ease-standard": motion.easing.standard,
    "--theme-ease-emphasized": motion.easing.emphasized,
  }
}

export function themeToCssVars(theme: ThemeConfig): CssVarMap {
  return {
    ...mapColorScale("color-neutral", theme.colors.neutral),
    ...mapColorScale("color-primary", theme.colors.primary),
    ...mapColorScale("color-secondary", theme.colors.secondary),
    ...mapColorScale("color-success", theme.colors.success),
    ...mapColorScale("color-warning", theme.colors.warning),
    ...mapColorScale("color-danger", theme.colors.danger),

    ...mapSemanticColors(theme.semantic),
    ...mapTypography(theme.typography),
    ...mapLayout(theme.layout),
    ...mapMotion(theme.motion),
  }
}