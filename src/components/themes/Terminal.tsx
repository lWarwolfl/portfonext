import Image from 'next/image'
import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { experiences } from '@/data/experiences'
import { footer } from '@/data/footer'
import { hero } from '@/data/hero'
import { links } from '@/data/links'
import { projects } from '@/data/projects'
import { skillGroups } from '@/data/skills'
import { socials } from '@/data/socials'
import { type LinkInterface, type SkillCategoryType } from '@/lib/types'
import styles from '@/styles/themes/Terminal.module.scss'
import photo from '@public/image/jpg/photo.jpg'

const skillColumns: SkillCategoryType[][] = [
  ['frontend', 'workflow'],
  ['backend', 'tools'],
]

const commandRank = ['./open', './source', './figma']

function projectCommand(link: LinkInterface): string {
  if (link.link.includes('github.com')) return './source'
  if (link.link.includes('figma.com')) return './figma'
  return './open'
}

function Prompt() {
  return (
    <>
      <span className={styles.ps1} aria-hidden="true">
        sina@portfolio:~$
      </span>
      <span className={styles.ps1s} aria-hidden="true">
        $
      </span>
    </>
  )
}

function CopyButton({ value }: { value: string }) {
  const [canCopy, setCanCopy] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setCanCopy(typeof navigator.clipboard !== 'undefined')
  }, [])

  if (!canCopy) return null

  const copy = () => {
    navigator.clipboard.writeText(value).then(
      () => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1500)
      },
      (error: unknown) => {
        void error
      }
    )
  }

  return (
    <button className={styles.copy} type="button" onClick={copy}>
      {copied ? 'copied' : 'copy'}
    </button>
  )
}

export default function Terminal() {
  const emailSocial = socials.find((social) => social.link.startsWith('mailto:'))
  const email = emailSocial ? emailSocial.link.replace('mailto:', '') : ''

  return (
    <div id="theme-terminal" className={styles.root}>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <header className={styles.siteHead}>
        <div className={clsx(styles.shell, styles.headRow)}>
          <a className={styles.brand} href="#hero" aria-label="Sina Kheiri, back to top">
            sina@portfolio:~$
          </a>
          <nav className={styles.nav} aria-label="Sections">
            {links
              .filter((link) => link.id !== 'hero')
              .map((link) => (
                <a key={link.id} href={`#${link.id}`}>
                  ./{link.id}
                </a>
              ))}
            <a href="#contact">./contact</a>
            <a className={styles.resume} href="/files/Resume.pdf" download>
              resume.pdf
              <svg className={styles.ext} viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                <path
                  d="M4 2h6v6M10 2 2 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section id="hero" className={styles.hero} aria-labelledby="hero-name">
          <div className={styles.shell}>
            <p className={styles.cmd}>
              <Prompt />
              <span className={styles.cmdText}>whoami</span>
            </p>
            <div className={styles.id}>
              <div>
                <h1 className={styles.name} id="hero-name">
                  {hero.name}
                  <span className={styles.caret} aria-hidden="true" />
                </h1>
                <p className={styles.heroRole}>{hero.content}</p>
              </div>
              <figure className={styles.portrait}>
                <Image
                  className={styles.portraitImage}
                  src={photo}
                  alt="Sina Kheiri"
                  width={600}
                  height={600}
                />
                <figcaption>
                  <span className={styles.perm}>-rw-r--r--</span>
                  <span>photo.jpg</span>
                </figcaption>
              </figure>
            </div>
            <p className={styles.cmd}>
              <Prompt />
              <span className={styles.cmdText}>cat about.txt</span>
            </p>
            <p className={styles.lead}>{hero.lead}</p>
            <dl className={styles.meta}>
              <div>
                <dt>location</dt>
                <dd>Tehran, Iran</dd>
              </div>
              <div>
                <dt>experience</dt>
                <dd>5+ years</dd>
              </div>
              <div>
                <dt>email</dt>
                <dd>
                  <a className={styles.ulLink} href={`mailto:${email}`}>
                    {email}
                  </a>
                  <CopyButton value={email} />
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <section id="skills" className={styles.block} aria-labelledby="skills-cmd">
          <div className={styles.shell}>
            <h2 className={styles.cmd} id="skills-cmd">
              <Prompt />
              <span className={styles.cmdText}>cat skills.txt</span>
            </h2>
            <div className={styles.skillCols}>
              {skillColumns.map((column) => (
                <div className={styles.skillCol} key={column.join('-')}>
                  {column.map((name) => {
                    const group = skillGroups.find((item) => item.name === name)
                    if (!group) return null
                    return (
                      <div key={group.name}>
                        <h3 className={styles.dir}>
                          {group.label}
                          <span className={styles.slash} aria-hidden="true">
                            /
                          </span>
                          <span className={styles.count}>{group.items.length} items</span>
                        </h3>
                        <ul className={styles.tree}>
                          {group.items.map((item) => (
                            <li key={item.name}>{item.name}</li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="experiences" className={styles.block} aria-labelledby="experiences-cmd">
          <div className={styles.shell}>
            <h2 className={styles.cmd} id="experiences-cmd">
              <Prompt />
              <span className={styles.cmdText}>cat experience.log</span>
            </h2>
            {experiences.map((item) => (
              <article className={styles.entry} key={item.employer}>
                <p className={styles.when}>{item.period}</p>
                <div>
                  <h3>
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noopener">
                        {item.employer}
                      </a>
                    ) : (
                      item.employer
                    )}
                  </h3>
                  <p className={styles.prop}>
                    <span className={styles.propRole}>{item.jobTitle}</span>
                    <span className={styles.sep} aria-hidden="true">
                      /
                    </span>
                    <span className={styles.loc}>{item.location}</span>
                  </p>
                  <p className={styles.about}>{item.about}</p>
                  <ul className={styles.points}>
                    {item.bullets.map((bullet, index) => (
                      <li key={index}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="projects" className={styles.block} aria-labelledby="projects-cmd">
          <div className={styles.shell}>
            <h2 className={styles.cmd} id="projects-cmd">
              <Prompt />
              <span className={styles.cmdText}>ls -l projects/</span>
            </h2>
            <p className={styles.total}>total {projects.length}</p>
            <div className={styles.listing}>
              {projects.map((item) => (
                <article className={styles.proj} key={item.title}>
                  <p className={styles.perm} aria-hidden="true">
                    drwxr-xr-x
                  </p>
                  <h3>
                    {item.title}
                    <span className={styles.slash} aria-hidden="true">
                      /
                    </span>
                  </h3>
                  <p className={styles.stack}>{item.accent.replace(/ - /g, ', ')}</p>
                  <p className={styles.desc}>{item.description}</p>
                  <p className={styles.plinks}>
                    {[...item.links]
                      .sort(
                        (a, b) =>
                          commandRank.indexOf(projectCommand(a)) -
                          commandRank.indexOf(projectCommand(b))
                      )
                      .map((link) => (
                        <a
                          key={link.link}
                          className={styles.ulLink}
                          href={link.link}
                          target="_blank"
                          rel="noopener"
                          aria-label={`${link.text} for ${item.title}`}
                        >
                          {projectCommand(link)}
                        </a>
                      ))}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className={styles.block} aria-labelledby="contact-cmd">
          <div className={styles.shell}>
            <h2 className={styles.cmd} id="contact-cmd">
              <Prompt />
              <span className={styles.cmdText}>./contact --all</span>
            </h2>
            <dl className={styles.contacts}>
              {socials.map((social) => {
                const text = social.link.replace(/^(mailto:|https?:\/\/)/, '')
                return (
                  <div className={styles.contactRow} key={social.label}>
                    <dt>{social.label.toLowerCase()}</dt>
                    <dd>
                      {social.link.startsWith('mailto:') ? (
                        <>
                          <a className={styles.ulLink} href={social.link}>
                            {text}
                          </a>
                          <CopyButton value={text} />
                        </>
                      ) : (
                        <a
                          className={styles.ulLink}
                          href={social.link}
                          target="_blank"
                          rel="noopener"
                        >
                          {text}
                        </a>
                      )}
                    </dd>
                  </div>
                )
              })}
              <div className={styles.contactRow}>
                <dt>resume</dt>
                <dd>
                  <a className={styles.ulLink} href="/files/Resume.pdf" download>
                    Resume.pdf
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <footer className={styles.siteFoot}>
        <div className={styles.shell}>
          <p className={styles.cmd}>
            <Prompt />
            <span className={styles.cmdText}>exit</span>
          </p>
          <p className={styles.footCredits}>
            {footer.text}{' '}
            <a className={styles.ulLink} href={footer.link} target="_blank" rel="noopener">
              {footer.name}
            </a>
            . Live at{' '}
            <a
              className={styles.ulLink}
              href="https://sinakheiri.dev/"
              target="_blank"
              rel="noopener"
            >
              sinakheiri.dev
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  )
}
