import Experiences from '@/components/landing/Experiences'
import Hero from '@/components/landing/Hero'
import Projects from '@/components/landing/Projects'
import Skills from '@/components/landing/Skills'
import Bento from '@/components/themes/Bento'
import Editorial from '@/components/themes/Editorial'
import Terminal from '@/components/themes/Terminal'
import { useTheme } from '@/components/themes/ThemeProvider'

export default function Home() {
  const { theme } = useTheme()

  if (theme === 'editorial') return <Editorial />
  if (theme === 'terminal') return <Terminal />
  if (theme === 'bento') return <Bento />

  return (
    <>
      <Hero />
      <Skills />
      <Experiences />
      <Projects />
    </>
  )
}
