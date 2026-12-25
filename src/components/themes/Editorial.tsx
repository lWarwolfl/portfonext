import { experiences } from '@/data/experiences'
import { footer } from '@/data/footer'
import { hero } from '@/data/hero'
import { links } from '@/data/links'
import { projects } from '@/data/projects'
import { skillGroups } from '@/data/skills'
import { socials } from '@/data/socials'
import styles from '@/styles/themes/Editorial.module.scss'
import photo from '@public/image/jpg/photo.jpg'
import clsx from 'clsx'
import Image from 'next/image'

const resumeLink = '/files/Resume.pdf'

const nameParts = hero.name.split(' ')
const firstName = nameParts[0] ?? hero.name
const lastName = nameParts.slice(1).join(' ')

const contentParts = hero.content.split(' | ')
const roleTitle = contentParts[0] ?? hero.content
const roleStack = contentParts.slice(1)

const years = experiences
  .flatMap((item) => item.period.split(' - '))
  .map((part) => Number(part.split('/')[1]))
  .filter((year) => Number.isFinite(year))
const firstYear = Math.min(...years)
const lastYear = Math.max(...years)

const base = experiences[0]?.location ?? ''
const email = socials.find((item) => item.link.startsWith('mailto:'))
const emailAddress = email?.link.replace('mailto:', '') ?? ''

function Arrow() {
  return (
    <svg
      className={styles.arrow}
      viewBox="0 0 12 12"
      width="10"
      height="10"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2.5 9.5 9.5 2.5M4.5 2.5h5v5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

export default function Editorial() {
  return (
    <div id="theme-editorial" className={styles.root}>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>

      <header className={styles.masthead}>
        <a className={styles.wordmark} href="#hero">
          {hero.name}
          <span className={styles.dot} aria-hidden="true">
            .
          </span>
        </a>

        <nav className={styles.nav} aria-label="Primary">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.text}
            </a>
          ))}

          <a className={styles.resume} href={resumeLink} download>
            Resume
            <Arrow />
          </a>
        </nav>
      </header>

      <main id="main">
        <section id="hero" className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroGrid}>
            <p className={clsx(styles.heroKicker, styles.label)}>
              <span>Portfolio</span>
              <span>2026</span>
            </p>

            <h1 id="hero-title" className={styles.heroName}>
              {firstName} {lastName ? <em>{lastName}</em> : null}
              <span className={styles.dot} aria-hidden="true">
                .
              </span>
            </h1>

            <div className={styles.heroRole}>
              <p className={styles.roleTitle}>{roleTitle}</p>
              <ul className={styles.roleStack}>
                {roleStack.map((stack) => (
                  <li key={stack}>{stack}</li>
                ))}
              </ul>
            </div>

            <dl className={styles.heroMeta}>
              <div>
                <dt className={styles.label}>Base</dt>
                <dd>{base}</dd>
              </div>
              <div>
                <dt className={styles.label}>Experience</dt>
                <dd>{lastYear - firstYear}+ years</dd>
              </div>
              {email ? (
                <div>
                  <dt className={styles.label}>Email</dt>
                  <dd>
                    <a className={styles.metaLink} href={email.link}>
                      {emailAddress}
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>

            <figure className={styles.heroPhoto}>
              <Image
                src={photo}
                alt="Sina Kheiri"
                width={640}
                height={640}
                className={styles.photo}
              />
              <figcaption className={styles.label}>{hero.name}</figcaption>
            </figure>
          </div>
        </section>

        <section id="summary" className={styles.section} aria-labelledby="summary-title">
          <div className={styles.secHead}>
            <span className={styles.secNo}>01</span>
            <h2 id="summary-title" className={styles.secTitle}>
              Summary
            </h2>
            <span className={clsx(styles.secNote, styles.label)}>Profile</span>
          </div>

          <div className={styles.summaryGrid}>
            <p className={styles.summaryLead}>{hero.lead}</p>
          </div>
        </section>

        <section id="skills" className={styles.section} aria-labelledby="skills-title">
          <div className={styles.secHead}>
            <span className={styles.secNo}>02</span>
            <h2 id="skills-title" className={styles.secTitle}>
              Skills
            </h2>
            <span className={clsx(styles.secNote, styles.label)}>Toolkit</span>
          </div>

          <div className={styles.skillRows}>
            {skillGroups.map((group) => (
              <div className={styles.skillRow} key={group.name}>
                <div className={styles.skillHead}>
                  <h3>{group.label}</h3>
                  <span className={styles.skillCount}>
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>

                <ul className={styles.skillList}>
                  {group.items.map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="experiences" className={styles.section} aria-labelledby="experiences-title">
          <div className={styles.secHead}>
            <span className={styles.secNo}>03</span>
            <h2 id="experiences-title" className={styles.secTitle}>
              Experience
            </h2>
            <span className={clsx(styles.secNote, styles.label)}>
              {firstYear} - {lastYear}
            </span>
          </div>

          <div className={clsx(styles.expHead, styles.label)} aria-hidden="true">
            <span>Period</span>
            <span>Role and organisation</span>
          </div>

          {experiences.map((item) => (
            <article className={styles.exp} key={item.employer}>
              <div className={styles.expWhen}>
                <span className={styles.expDates}>{item.period}</span>
                <span className={styles.label}>{item.location}</span>
              </div>

              <div className={styles.expBody}>
                <div className={styles.expId}>
                  <h3 className={styles.expRole}>{item.jobTitle}</h3>
                  <p className={styles.expOrg}>
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noopener">
                        {item.employer}
                        <Arrow />
                      </a>
                    ) : (
                      item.employer
                    )}
                  </p>
                </div>

                <div className={styles.expDetail}>
                  <p className={styles.expAbout}>{item.about}</p>
                  <ul className={styles.expPoints}>
                    {item.bullets.map((bullet, index) => (
                      <li key={index}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section id="projects" className={styles.section} aria-labelledby="projects-title">
          <div className={styles.secHead}>
            <span className={styles.secNo}>04</span>
            <h2 id="projects-title" className={styles.secTitle}>
              Projects
            </h2>
            <span className={clsx(styles.secNote, styles.label)}>{projects.length} entries</span>
          </div>

          <div className={clsx(styles.projHead, styles.label)} aria-hidden="true">
            <span>No.</span>
            <span>Project</span>
            <span>Stack</span>
            <span>Links</span>
          </div>

          <ol>
            {projects.map((item, index) => (
              <li className={styles.proj} key={item.title}>
                <span className={styles.projNo}>{String(index + 1).padStart(2, '0')}</span>

                <div className={styles.projBody}>
                  <h3 className={styles.projTitle}>
                    <a href={item.link} target="_blank" rel="noopener">
                      {item.title}
                    </a>
                  </h3>
                  <p className={styles.projDesc}>{item.description}</p>
                </div>

                <p className={styles.projStack}>{item.accent.split(' - ').join(', ')}</p>

                <div className={styles.projLinks}>
                  {item.links.map((link) => (
                    <a key={link.link} href={link.link} target="_blank" rel="noopener">
                      {link.text}
                      <Arrow />
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer id="contact" className={styles.colophon} aria-labelledby="colophon-title">
        <div className={styles.colophonInner}>
          <div className={styles.secHead}>
            <span className={styles.secNo}>05</span>
            <h2 id="colophon-title" className={styles.secTitle}>
              Colophon
            </h2>
            <span className={clsx(styles.secNote, styles.label)}>Contact</span>
          </div>

          <div className={styles.colophonGrid}>
            <div className={styles.colophonMail}>
              <p className={styles.label}>Email</p>
              {email ? (
                <a className={styles.mail} href={email.link}>
                  {emailAddress}
                  <Arrow />
                </a>
              ) : null}
            </div>

            <nav className={styles.colophonNav} aria-label="Social links">
              <p className={styles.label}>Elsewhere</p>
              <ul className={styles.socialList}>
                {socials.map((social) => {
                  const external = !social.link.startsWith('mailto:')
                  return (
                    <li key={social.link}>
                      <a
                        href={social.link}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener' : undefined}
                      >
                        {social.label}
                        <Arrow />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

          <div className={styles.colophonMeta}>
            <p>
              {footer.text}{' '}
              <a href={footer.link} target="_blank" rel="noopener">
                {footer.name}
              </a>
            </p>
            <p>Set in Instrument Serif and Archivo</p>
            <p>
              <a href={resumeLink} download>
                Resume (PDF)
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
