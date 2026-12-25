import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import type { HeroStat } from '../../hooks/useGoogleSheets'
import type { LiveHeroStat } from '../../lib/heroStats'
import { responsiveImage } from '../../lib/images'

interface HeroProgramme {
  name: string
  fact: string
  to: string
  image: string
  alt: string
  /** object-position, chosen per photo so faces stay in frame. */
  position: string
  wide?: boolean
}

const heroProgrammes: HeroProgramme[] = [
  {
    name: 'Flintshire Run Club',
    fact: 'Tuesdays and Thursdays, 18:00',
    to: '/run-club',
    image: '/images/frc-half-maz.jpeg',
    alt: 'Six Flintshire Run Club runners wearing race medals',
    position: '50% 20%',
    wide: true,
  },
  {
    name: 'Couch to 5K',
    fact: 'Free, nine weeks',
    to: '/run-club#couch-to-5k',
    image: '/images/c25k-26.jpeg',
    alt: 'A Couch to 5K group outside Number One HSP',
    position: '45% 85%',
  },
  {
    name: 'Weightlifting Club',
    fact: 'All levels welcome',
    to: '/weightlifting-club',
    image: '/images/oly-coaching-tripext2.jpg',
    alt: 'A lifter practising a pull while a coach watches',
    position: '60% 25%',
  },
  {
    name: 'Stay Strong',
    fact: 'Ages 55 and over',
    to: '/wellbeing#stay-strong',
    image: '/images/strong-gail-deadlift.jpg',
    alt: 'A Stay Strong member lifting a barbell',
    position: '50% 25%',
  },
]

const textLink =
  'font-semibold text-teal underline underline-offset-4 hover:text-ink transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2'

interface HomeHeroProps {
  liveStats: LiveHeroStat[]
  /** Hand-entered figures from the Summary tab, used when the live feed is empty. */
  fallbackStats: HeroStat[]
  loading: boolean
}

function StatsLine({ liveStats, fallbackStats, loading }: HomeHeroProps) {
  if (liveStats.length > 0) {
    const [attendances, sessions] = liveStats
    const period = attendances.period.charAt(0).toLowerCase() + attendances.period.slice(1)
    return (
      <p>
        <b className="text-ink">{attendances.value}</b> attendances at <b className="text-ink">{sessions.value}</b>{' '}
        sessions, {period}. <Link to="/impact" className={textLink}>See our impact</Link>
      </p>
    )
  }
  if (fallbackStats.length > 0) {
    return (
      <p>
        {fallbackStats.map(s => (
          <span key={s.label} className="mr-4">
            <b className="text-ink">{s.value}</b> {s.label}
          </span>
        ))}
        <Link to="/impact" className={textLink}>See our impact</Link>
      </p>
    )
  }
  // Hold the line's height while the live feed loads to avoid layout shift.
  return loading ? <p aria-hidden="true">&nbsp;</p> : null
}

export function HomeHero(stats: HomeHeroProps) {
  return (
    <section className="bg-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-0 pt-6 lg:pt-7 pb-10 lg:pb-12">
        <div className="lg:grid lg:grid-cols-[1fr_384px] lg:gap-12 lg:items-end">
          <h1 className="font-display font-black uppercase text-ink tracking-[-0.01em] text-[clamp(52px,16.6vw,76px)] leading-[0.9] lg:text-[clamp(84px,7.6vw,108px)] lg:leading-[0.88]">
            Lifting communities together
          </h1>
          <div>
            <p className="font-body text-lg text-ink-light leading-relaxed max-w-[34ch] mt-4 lg:mt-0 mb-5">
              Coached running, weightlifting and strength sessions across Flintshire. Most are free to try, and beginners are always welcome.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button variant="primary" href="/run-club">Join Run Club</Button>
              <Link to="/run-club#couch-to-5k" className={`font-body inline-flex items-center min-h-[44px] ${textLink}`}>
                New to running?
              </Link>
            </div>
          </div>
        </div>

        {/* Each photo is the way in to that programme. Swipes sideways below lg. */}
        <ul className="mt-5 lg:mt-7 -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 py-1 flex lg:grid lg:grid-cols-[2.1fr_1fr_1fr_1fr] gap-3 lg:gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-4 sm:scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {heroProgrammes.map(p => (
            <li
              key={p.name}
              className={`snap-start shrink-0 lg:shrink lg:basis-auto ${p.wide ? 'basis-[84%] sm:basis-[56%]' : 'basis-[62%] sm:basis-[34%]'}`}
            >
              <Link
                to={p.to}
                className="group block rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
              >
                <span className="block h-[270px] sm:h-[320px] lg:h-[clamp(270px,38vh,400px)] rounded-card overflow-hidden bg-surface-muted">
                  <img
                    {...responsiveImage(p.image)}
                    sizes={p.wide ? '(min-width: 1024px) 480px, (min-width: 640px) 56vw, 95vw' : '(min-width: 1024px) 290px, (min-width: 640px) 34vw, 62vw'}
                    alt={p.alt}
                    loading={p.wide ? 'eager' : 'lazy'}
                    fetchPriority={p.wide ? 'high' : 'auto'}
                    className="block w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: p.position }}
                  />
                </span>
                <span className="block font-display font-extrabold text-2xl leading-[1.1] text-ink mt-3 group-hover:text-teal transition-colors">
                  {p.name}
                </span>
                <span className="block font-body text-[15px] text-ink-light">{p.fact}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-5 lg:mt-7 grid gap-3 lg:grid-cols-[1fr_auto] lg:gap-12 font-body text-base text-ink-light">
          <p>
            Also running: <Link to="/run-club#womens-run-club" className={textLink}>Women's Track Running</Link>,{' '}
            <Link to="/weightlifting-club#youth-weightlifting" className={textLink}>Youth Weightlifting</Link> and{' '}
            <Link to="/wellbeing#girls-gym-session" className={textLink}>Girls Gym Sessions</Link>.
          </p>
          <StatsLine {...stats} />
        </div>
      </div>
    </section>
  )
}
