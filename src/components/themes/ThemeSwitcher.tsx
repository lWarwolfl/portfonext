import { useTheme } from '@/components/themes/ThemeProvider'
import { themes } from '@/data/themes'
import styles from '@/styles/themes/ThemeSwitcher.module.scss'
import clsx from 'clsx'
import { useEffect, useState } from 'react'

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const hero = document.getElementById('hero')

      if (!hero) {
        setHidden(false)
        return
      }

      const rect = hero.getBoundingClientRect()
      setHidden(rect.bottom <= 24 || rect.top > window.innerHeight)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [theme])

  return (
    <div
      className={clsx(styles.switcher, hidden && styles.away)}
      role="group"
      aria-label="Portfolio theme"
    >
      {themes.map((item) => (
        <button
          key={item.id}
          type="button"
          className={clsx(styles.button, theme === item.id && styles.active)}
          aria-pressed={theme === item.id}
          onClick={() => setTheme(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
