// theme/migrate.ts
import { ThemeOverride } from "./override"
export interface StoredTheme {
  version: number
  baseTheme: string
  override: ThemeOverride
}


export function migrateTheme(
  stored: StoredTheme
): StoredTheme {
  switch (stored.version) {
    case 1:
      return stored
    default:
      return stored
  }
}



