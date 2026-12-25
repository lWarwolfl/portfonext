export type ThemeId = 'current' | 'editorial' | 'terminal' | 'bento'

export interface ThemeInterface {
  id: ThemeId
  label: string
  background: string
}

export const themes: ThemeInterface[] = [
  { id: 'current', label: 'Current', background: '#0a0a0b' },
  { id: 'editorial', label: 'Editorial', background: '#f3f1ea' },
  { id: 'terminal', label: 'Terminal', background: '#060a0e' },
  { id: 'bento', label: 'Bento', background: '#f2eee6' },
]

export const themeStorageKey = 'portfonext-theme'

export function pickTheme(value: string | null | undefined): ThemeInterface | undefined {
  return themes.find((theme) => theme.id === value)
}
