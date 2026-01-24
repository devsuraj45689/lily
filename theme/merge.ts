// theme/merge.ts
export function mergeTheme<T>(base: T, override?: Partial<T>): T {
  if (!override) return base

  const result = { ...base }

  for (const key in override) {
    const overrideValue = override[key]
    if (overrideValue === undefined) continue

    if (
      typeof overrideValue === "object" &&
      !Array.isArray(overrideValue) &&
      overrideValue !== null
    ) {
      result[key] = mergeTheme(
        (base as any)[key],
        overrideValue as any
      )
    } else {
      result[key] = overrideValue as any
    }
  }

  return result
}
