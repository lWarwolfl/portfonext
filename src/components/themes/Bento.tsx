import clsx from 'clsx'
import Image from 'next/image'
import { experiences } from '@/data/experiences'
import { footer } from '@/data/footer'
import { hero } from '@/data/hero'
import { links } from '@/data/links'
import { projects } from '@/data/projects'
import { skillGroups } from '@/data/skills'
import { socials } from '@/data/socials'
import { type SkillCategoryType } from '@/lib/types'
import styles from '@/styles/themes/Bento.module.scss'
import photo from '@public/image/jpg/photo.jpg'

const groupClasses: Record<SkillCategoryType, string | undefined> = {
  frontend: styles.skillFront,
  backend: styles.skillBack,
  workflow: styles.skillTest,
  tools: styles.skillTools,
}

const jobClasses = [styles.jobSpark, styles.jobEx, styles.jobAgah, styles.jobPonisha]

const featuredTiles = [
  { index: 0, className: styles.projMocko, dark: true },
  { index: 1, className: styles.projVoice, dark: false },
  { index: 3, className: styles.projGreen, dark: false },
]

const years = experiences.flatMap((item) => item.period.match(/\d{4}/g) ?? []).map(Number)
const firstYear = Math.min(...years)
const lastYear = Math.max(...years)
const totalSkills = skillGroups.reduce((total, group) => total + group.items.length, 0)
const emailSocial = socials.find((item) => item.link.startsWith('mailto:'))
const githubSocial = socials.find((item) => item.label === 'GitHub')
const location = experiences.find((item) => item.location !== 'Remote')?.location ?? ''
const siteProject = projects.find((item) => item.title === 'Portfonext')
const [firstName = '', ...restName] = hero.name.split(' ')
const lastName = restName.join(' ')
const initials = hero.name
  .split(' ')
  .map((part) => part.charAt(0))
  .join('')
  .toUpperCase()

const sectionLabel = (id: string) => links.find((item) => item.id === id)?.text ?? ''

const displayLink = (link: string) =>
  link
    .replace(/^mailto:/, '')
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/$/, '')

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  )
}

export default function Bento() {
  return (
    <div id="theme-bento" className={styles.root}>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <header>
        <div className={clsx(styles.wrap, styles.topInner)}>
          <a className={styles.brand} href="#hero" aria-label={`${hero.name}, back to top`}>
            <span aria-hidden="true">{initials}</span>
          </a>
          <nav className={styles.nav} aria-label="Sections">
            {links.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.text}
              </a>
            ))}
          </nav>
          <a className={styles.topResume} href="/files/Resume.pdf" download>
            Resume
            <Arrow />
          </a>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section id="hero" className={clsx(styles.sec, styles.secHero)} aria-labelledby="hero-title">
          <div className={styles.wrap}>
            <div className={styles.grid}>
              <article className={clsx(styles.tile, styles.tileIntro)}>
                <p className={styles.kicker}>{sectionLabel('hero')}</p>
                <h1 id="hero-title">
                  {firstName} <span>{lastName}</span>
                </h1>
                <p className={styles.role}>{hero.content}</p>
                <p className={styles.lead}>{hero.lead}</p>
                <div className={styles.ctaRow}>
                  <a className={clsx(styles.btn, styles.btnInk)} href="/files/Resume.pdf" download>
                    Resume
                    <Arrow />
                  </a>
                  {githubSocial && (
                    <a
                      className={clsx(styles.btn, styles.btnOutline)}
                      href={githubSocial.link}
                      target="_blank"
                      rel="noopener"
                    >
                      {githubSocial.label}
                      <Arrow />
                    </a>
                  )}
                </div>
              </article>
              <figure className={clsx(styles.tile, styles.tilePhoto)}>
                <Image src={photo} alt="Sina Kheiri" width={600} height={600} />
                {location && <figcaption className={styles.photoTag}>{location}</figcaption>}
              </figure>
              <div className={clsx(styles.tile, styles.tileMeta)}>
                <div className={styles.metaRow}>
                  <span className={styles.k}>Based in</span>
                  <span className={styles.v}>{location}</span>
                </div>
                <div className={styles.metaRow}>
                  <span className={styles.k}>Experience</span>
                  <span className={styles.v}>{lastYear - firstYear}+ years</span>
                </div>
                {emailSocial && (
                  <div className={styles.metaRow}>
                    <span className={styles.k}>{emailSocial.label}</span>
                    <a className={clsx(styles.v, styles.vMail)} href={emailSocial.link}>
                      {displayLink(emailSocial.link)}
                    </a>
                  </div>
                )}
              </div>
              <article className={clsx(styles.tile, styles.tileInk, styles.isDark, styles.tileStat)}>
                <p className={clsx(styles.kicker, styles.kickerLight)}>Impact</p>
                <div>
                  <p className={styles.num}>10k+</p>
                  <p className={styles.statCap}>
                    users on Mocko.ai, built and maintained with the team at Sparkbridge.
                  </p>
                </div>
                <p className={styles.statFoot}>
                  Built 10 AI-driven MVPs in 12 months while handling tight deadlines.
                </p>
              </article>
              <article className={clsx(styles.tile, styles.tileAccent, styles.tileSetup)}>
                <p className={clsx(styles.kicker, styles.kickerAccent)}>Setup</p>
                <p className={styles.num}>20%</p>
                <p className={styles.statCap}>
                  faster startup project setup time and more consistent code through shared template
                  repos.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="skills" className={styles.sec} aria-labelledby="skills-title">
          <div className={styles.wrap}>
            <div className={styles.secHead}>
              <span className={styles.secIdx}>01</span>
              <h2 id="skills-title">{sectionLabel('skills')}</h2>
              <span className={styles.secRule} aria-hidden="true" />
              <span className={styles.secMeta}>
                {skillGroups.length} groups / {totalSkills} skills
              </span>
            </div>
            <div className={styles.grid}>
              {skillGroups.map((group) => (
                <article
                  key={group.name}
                  className={clsx(
                    styles.tile,
                    groupClasses[group.name],
                    group.name === 'workflow' && styles.isDark
                  )}
                >
                  <div className={styles.skillHead}>
                    <h3>{group.label}</h3>
                    <span className={styles.skillCount}>{group.items.length}</span>
                  </div>
                  <ul className={styles.chips}>
                    {group.items.map((item) => (
                      <li className={styles.chip} key={item.name}>
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experiences" className={styles.sec} aria-labelledby="exp-title">
          <div className={styles.wrap}>
            <div className={styles.secHead}>
              <span className={styles.secIdx}>02</span>
              <h2 id="exp-title">{sectionLabel('experiences')}</h2>
              <span className={styles.secRule} aria-hidden="true" />
              <span className={styles.secMeta}>
                {experiences.length} roles / {firstYear} - {lastYear}
              </span>
            </div>
            <div className={styles.grid}>
              {experiences.map((item, index) => (
                <article
                  key={item.employer}
                  className={clsx(styles.tile, styles.job, jobClasses[index])}
                >
                  <div>
                    <div className={styles.jobTop}>
                      <span className={styles.jobDate}>{item.period}</span>
                      <span className={styles.jobPlace}>{item.location}</span>
                    </div>
                    <h3>
                      {item.link ? (
                        <a href={item.link} target="_blank" rel="noopener">
                          {item.employer}
                          <Arrow />
                        </a>
                      ) : (
                        item.employer
                      )}
                    </h3>
                    <p className={styles.jobRole}>{item.jobTitle}</p>
                  </div>
                  <div>
                    <p className={styles.jobAbout}>{item.about}</p>
                    <ul className={styles.points}>
                      {item.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className={styles.sec} aria-labelledby="projects-title">
          <div className={styles.wrap}>
            <div className={styles.secHead}>
              <span className={styles.secIdx}>03</span>
              <h2 id="projects-title">{sectionLabel('projects')}</h2>
              <span className={styles.secRule} aria-hidden="true" />
              <span className={styles.secMeta}>
                {projects.length} projects / {featuredTiles.length} featured
              </span>
            </div>
            <div className={styles.grid}>
              {featuredTiles.map((tile) => {
                const item = projects[tile.index]
                if (!item) return null
                const primary = item.links[0]
                if (!primary) return null
                return (
                  <article
                    key={item.title}
                    className={clsx(
                      styles.tile,
                      styles.proj,
                      tile.className,
                      tile.dark && styles.isDark
                    )}
                  >
                    <div className={styles.projTop}>
                      <p className={styles.kicker}>Featured</p>
                      <span className={styles.projNo}>
                        {String(tile.index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className={styles.projStack}>{item.accent.split(' - ').join(', ')}</p>
                    <p className={styles.projDesc}>{item.description}</p>
                    <a
                      className={styles.projLink}
                      href={primary.link}
                      target="_blank"
                      rel="noopener"
                    >
                      {primary.text}
                      <Arrow />
                    </a>
                  </article>
                )
              })}
              <div className={clsx(styles.tile, styles.tileIndex)}>
                <div className={styles.indexHead}>
                  <h3>All projects</h3>
                  <span className={styles.indexCount}>{projects.length} projects</span>
                </div>
                <ol className={styles.index}>
                  {projects.map((item, index) => (
                    <li key={item.title}>
                      <span className={styles.idxNo}>{String(index + 1).padStart(2, '0')}</span>
                      <span className={styles.idxMain}>
                        <span className={styles.idxName}>{item.title}</span>
                        <span className={styles.idxStack}>{item.accent.split(' - ').join(', ')}</span>
                      </span>
                      <span className={styles.idxLinks}>
                        {item.links.map((link) => (
                          <a
                            key={link.link}
                            href={link.link}
                            target="_blank"
                            rel="noopener"
                            aria-label={`${item.title} ${link.text}`}
                          >
                            {link.text}
                          </a>
                        ))}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className={styles.sec} aria-labelledby="contact-title">
          <div className={styles.wrap}>
            <div className={styles.secHead}>
              <span className={styles.secIdx}>04</span>
              <h2 id="contact-title">Contact</h2>
              <span className={styles.secRule} aria-hidden="true" />
              <span className={styles.secMeta}>{location}</span>
            </div>
            <div className={styles.grid}>
              <article className={clsx(styles.tile, styles.tileAccent, styles.tileContact)}>
                {emailSocial && (
                  <>
                    <p className={clsx(styles.kicker, styles.kickerAccent)}>{emailSocial.label}</p>
                    <h3 className={styles.contactH}>
                      <a href={emailSocial.link}>{displayLink(emailSocial.link)}</a>
                    </h3>
                  </>
                )}
                <p className={styles.contactNote}>{hero.content}</p>
                <div className={styles.ctaRow}>
                  <a className={clsx(styles.btn, styles.btnInk)} href="/files/Resume.pdf" download>
                    Resume
                    <Arrow />
                  </a>
                </div>
              </article>
              <article className={clsx(styles.tile, styles.tileInk, styles.isDark, styles.tileSocials)}>
                <p className={clsx(styles.kicker, styles.kickerLight)}>Elsewhere</p>
                <ul className={styles.socials}>
                  {socials.map((item) => {
                    const mail = item.link.startsWith('mailto:')
                    return (
                      <li key={item.label}>
                        <a
                          href={item.link}
                          target={mail ? undefined : '_blank'}
                          rel={mail ? undefined : 'noopener'}
                        >
                          <span className={styles.sText}>
                            <span className={styles.sNet}>{item.label}</span>
                            <span className={styles.sHandle}>{displayLink(item.link)}</span>
                          </span>
                          <Arrow />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </article>
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.foot}>
        <div className={clsx(styles.wrap, styles.footInner)}>
          <p>
            {footer.text}{' '}
            <a href={footer.link} target="_blank" rel="noopener">
              {footer.name}
              <Arrow />
            </a>
          </p>
          {siteProject && (
            <p>
              <a href={siteProject.link} target="_blank" rel="noopener">
                {displayLink(siteProject.link)}
                <Arrow />
              </a>
            </p>
          )}
        </div>
      </footer>
    </div>
  )
}
