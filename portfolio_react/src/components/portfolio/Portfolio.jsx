import './Portfolio.css'
import { useTranslation } from 'react-i18next'

const baseUrl = import.meta.env.BASE_URL

// The projects in the order they are shown
const projectData = [
  {
    key: 'jobaxs',
    image: 'images/projects/jobaxs.jpg',
    actions: [
      { labelKey: 'projectWebsite', href: 'https://jobaxs.se/sv', variant: 'primary' },
    ],
  },
  {
    key: 'fiffig',
    image: 'images/projects/fiffig.jpg',
    contain: true,
    backdrop: '#0b0b0b',
    actions: [
      { labelKey: 'projectSoon', disabled: true },
    ],
  },
  {
    key: 'korkortsfokus',
    image: 'images/projects/korkortsfokus.jpg',
    position: 'top',
    actions: [
      { labelKey: 'projectWebsite', href: 'https://korkortsfokus.se/' },
      { labelKey: 'projectAndroid', href: 'https://play.google.com/store/apps/details?id=se.korkortsfokus.app', variant: 'primary' },
      { labelKey: 'projectIos', href: 'https://apps.apple.com/se/app/id6845550759' },
    ],
  },
  {
    key: 'prisento',
    image: 'images/projects/prisento.png',
    contain: true,
    backdrop: '#ffffff',
    actions: [
      { labelKey: 'projectWebsite', href: 'https://prisento.com/' },
      { labelKey: 'projectAndroid', href: 'https://play.google.com/store/apps/details?id=com.prisento.app', variant: 'primary' },
      { labelKey: 'projectIos', href: 'https://apps.apple.com/se/app/prisento/id6759288718' },
    ],
  },
  {
    key: 'ludo',
    image: 'images/projects/ludo.jpg',
    actions: [
      { labelKey: 'projectAndroid', href: 'https://play.google.com/store/apps/details?id=com.dvnoweb.ludojatzi', variant: 'primary' },
      { labelKey: 'projectIos', href: 'https://apps.apple.com/se/app/ludo-yatzi/id6841343506' },
    ],
  },
  {
    key: 'classicon',
    image: 'images/projects/classicon.jpg',
    actions: [
      { labelKey: 'projectAndroid', href: 'https://play.google.com/store/apps/details?id=se.dvnoweb.classicon', variant: 'primary' },
      { labelKey: 'projectIos', href: 'https://apps.apple.com/se/app/id6846824031' },
    ],
  },
  {
    key: 'squishySlize',
    image: 'images/projects/squishy-slize.jpg',
    position: 'center 20%',
    actions: [
      { labelKey: 'projectAndroid', href: 'https://play.google.com/store/apps/details?id=se.dvnoweb.squishyslize', variant: 'primary' },
    ],
  },
  {
    key: 'clurigo',
    image: 'images/projects/clurigo.jpg',
    contain: true,
    backdrop: '#f4f1ea',
    actions: [
      { labelKey: 'projectAndroid', href: 'https://play.google.com/store/apps/details?id=se.dvnoweb.clurigo', variant: 'primary' },
    ],
  },
  {
    key: 'eventBooking',
    image: 'images/pf6.png',
    actions: [
      { labelKey: 'projectGithub', href: 'https://github.com/DVNOWEB' },
      { labelKey: 'projectLiveDemo', href: 'https://youtu.be/CaN9S1Iy5i8', variant: 'primary' },
    ],
  },
  {
    key: 'coworking',
    image: 'images/pf4.png',
    actions: [
      { labelKey: 'projectGithub', href: 'https://github.com/DVNOWEB/co_working' },
      { labelKey: 'projectLiveDemo', href: 'https://www.youtube.com/watch?v=LJeURc3BPMA&t=68s', variant: 'primary' },
    ],
  },
  {
    key: 'portfolio',
    image: 'images/pf1.png',
    actions: [
      { labelKey: 'projectGithub', href: 'https://github.com/DVNOWEB/Portfolio.git' },
      { labelKey: 'projectLiveDemo', href: 'https://danozaganjor.com/#webdeveloper', variant: 'primary' },
    ],
  },
  {
    key: 'shoppingCart',
    image: 'images/pf2.png',
    actions: [
      { labelKey: 'projectGithub', href: 'https://github.com/DVNOWEB/webshop_project' },
      { labelKey: 'projectLiveDemo', href: 'https://youtu.be/AJE2hXOU41w', variant: 'primary' },
    ],
  },
]
const Portfolio = () => {
  const { t } = useTranslation()
  return (
    <section id="portfolio">
      <span className="header_span">{t('portfolioSpan')}</span>
      <h2>{t('portfolioH2')}</h2>

      <div className="container portfolio__container">
        {projectData.map(({ key, image, contain, backdrop, position, actions }) => {
          const title = t(`projects.${key}.title`)
          const previewLink = actions.find(({ href }) => href)?.href
          const picture = (
            <img
              src={`${baseUrl}${image}`}
              alt={title}
              loading="lazy"
              style={{ objectFit: contain ? 'contain' : 'cover', objectPosition: position }}
            />
          )

          return (
            <article key={key} className="portfolio__item">
              <div className="portfolio__item-image">
                <div className="portfolio__item-picture" style={{ background: backdrop }}>
                  {previewLink ? (
                    <a href={previewLink} target="_blank" rel="noreferrer">
                      {picture}
                    </a>
                  ) : (
                    picture
                  )}
                </div>

                <h3>{title}</h3>
                <p className="p_description">{t(`projects.${key}.description`)}</p>
              </div>

              <div className="portfolio__item-cta">
                {actions.map(({ labelKey, href, variant, disabled }) => {
                  const className = variant === 'primary' ? 'btn btn-primary' : 'btn'
                  const label = t(labelKey)

                  if (disabled) {
                    return (
                      <span key={label} className={`${className} btn-disabled`} aria-disabled="true">
                        {label}
                      </span>
                    )
                  }

                  return (
                    <a
                      key={label}
                      href={href}
                      className={className}
                      target="_blank"
                      rel="noreferrer">
                      {label}
                    </a>
                  )
                })}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Portfolio
