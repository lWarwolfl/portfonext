import { pickTheme, themeStorageKey, themes, type ThemeId } from '@/data/themes'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { flushSync } from 'react-dom'

interface ThemeContextValue {
  theme: ThemeId
  setTheme: (theme: ThemeId) => void
}

interface Props {
  children: ReactNode
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function readStorage(key: string) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    return
  }
}

export function ThemeProvider({ children }: Props) {
  const [theme, setThemeState] = useState<ThemeId>('current')
  const themeRef = useRef<ThemeId>('current')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const requested = pickTheme(params.get('theme')) ?? pickTheme(readStorage(themeStorageKey))

    if (!requested || requested.id === themeRef.current) return

    themeRef.current = requested.id
    setThemeState(requested.id)

    if (params.get('theme')) writeStorage(themeStorageKey, requested.id)
  }, [])

  useEffect(() => {
    const background = themes.find((item) => item.id === theme)?.background ?? themes[0]?.background

    if (!background) return

    document.body.style.backgroundColor = background
  }, [theme])

  const setTheme = useCallback((next: ThemeId) => {
    if (next === themeRef.current) return

    themeRef.current = next
    writeStorage(themeStorageKey, next)

    const apply = () => {
      flushSync(() => setThemeState(next))
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (typeof document.startViewTransition === 'function' && !reduced) {
      document.startViewTransition(apply)
      return
    }

    apply()

    if (reduced) return

    const root = document.getElementById('theme-root')
    if (!root) return

    root.classList.remove('theme-enter')
    void root.offsetWidth
    root.classList.add('theme-enter')
  }, [])

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) throw new Error('useTheme must be used inside ThemeProvider')

  return context
}
