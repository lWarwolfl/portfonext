import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import { useTheme } from '@/components/themes/ThemeProvider'
import ThemeSwitcher from '@/components/themes/ThemeSwitcher'
import CustomHead from '@/components/utils/CustomHead'
import { WebGLParticles } from '@/components/utils/Particles'
import useWindowSize from '@/lib/useWindowSize'
import clsx from 'clsx'
import {
  Archivo,
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  Instrument_Serif,
  Manrope,
  Poppins,
  Roboto_Mono,
} from 'next/font/google'

const sans = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
})

const mono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
})

const editorialSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-editorial-serif',
})

const editorialSans = Archivo({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-editorial-sans',
})

const terminalMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-terminal-mono',
})

const bentoDisplay = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bento-display',
})

const bentoSans = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-bento-sans',
})

interface Props {
  children: React.ReactNode
}

export default function MainLayout({ children }: Props) {
  const isMobile = useWindowSize()
  const { theme } = useTheme()
  const current = theme === 'current'

  return (
    <>
      <CustomHead />
      <div
        id="theme-root"
        className={clsx(
          sans.variable,
          mono.variable,
          editorialSerif.variable,
          editorialSans.variable,
          terminalMono.variable,
          bentoDisplay.variable,
          bentoSans.variable
        )}
      >
        {current ? (
          <>
            <WebGLParticles size={isMobile ? 260 : 200} />
            <Header />
            <main className="current-main">
              <div className="width-fix">
                {children}
                <Footer />
              </div>
            </main>
          </>
        ) : (
          children
        )}
        <ThemeSwitcher />
      </div>
    </>
  )
}
