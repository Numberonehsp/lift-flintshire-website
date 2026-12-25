import { Seo } from '../components/Seo'
import { Link } from 'react-router-dom'
import { SectionWrapper } from '../components/layout/SectionWrapper'
import { WaveDivider } from '../components/layout/WaveDivider'
import { Card } from '../components/ui/Card'
import { HomeHero } from '../components/home/HomeHero'
import { NewsletterSignup } from '../components/forms/NewsletterSignup'
import { Testimonial } from '../components/ui/Testimonial'
import { useGoogleSheets } from '../hooks/useGoogleSheets'
import { buildHeroStats } from '../lib/heroStats'

export default function Home() {
  const { data: sheetsData, loading: statsLoading, fallbackHeroStats, isSample } = useGoogleSheets()
  // Never show figures built from the bundled sample rows on the public home page.
  const liveStats = sheetsData && !isSample ? buildHeroStats(sheetsData) : []

  return (
    <>
      <Seo
        title="Lift Flintshire CIC — Community Strength, Fitness & Wellbeing"
        description="Lift Flintshire CIC delivers inclusive strength, fitness, and wellbeing programmes across Flintshire, North Wales. Open to everyone, regardless of age or ability."
        path="/"
        ogDescription="Building stronger communities, one session at a time. Stay Strong, Flintshire Run Club, and Flintshire Weightlifting Club."
      />

      <HomeHero liveStats={liveStats} fallbackStats={fallbackHeroStats} loading={statsLoading} />

      <WaveDivider fromColor="#FAFAF8" toColor="#376A6B" />

      {/* Mission strip */}
      <SectionWrapper variant="teal" innerClassName="text-center">
        <h2 className="font-display font-extrabold text-h2 text-white mb-4">
          Building stronger communities,<br className="hidden md:block" /> one session at a time.
        </h2>
        <p className="font-body text-lg text-white/80 max-w-2xl mx-auto">
          We're a Community Interest Company, which means every penny we raise goes back into delivering more sessions, reaching more people, and making Flintshire a healthier place to live.
        </p>
      </SectionWrapper>

      {/* Aims */}
      <SectionWrapper variant="light">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-body font-semibold text-[11px] uppercase tracking-[0.08em] text-teal mb-4">Our aim</p>
          <h2 className="font-display font-extrabold text-h2 text-ink mb-6">A stronger, healthier Flintshire, open to everyone</h2>
          <p className="font-body text-lg text-ink-light leading-relaxed mb-6">
            We make fitness genuinely accessible, whatever your age, ability, income or experience. Most of our programmes are free or free to try, and every coach is trained to welcome complete beginners.
          </p>
          <Link to="/about" className="font-body font-semibold text-teal hover:underline">Read our objectives →</Link>
        </div>
      </SectionWrapper>

      {/* Entry cards */}
      <SectionWrapper variant="muted">
        <h2 className="font-display font-extrabold text-h2 text-ink mb-10">Find your place</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card
            variant="programme"
            title="Flintshire Run Club"
            description="Guided runs for every pace, plus Couch to 5K and Women's Track Running."
            badge="Running"
            href="/run-club"
            imageSrc="/images/frc-castle.jpeg"
          />
          <Card
            variant="programme"
            title="Flintshire Weightlifting Club"
            description="Coached Olympic lifting for all levels, and a free beginners programme for ages 11 to 17."
            badge="Weightlifting"
            href="/weightlifting-club"
            imageSrc="/images/oly-coaching2.jpg"
          />
        </div>
        <p className="font-body text-base text-ink-light mt-8 text-center">
          Looking for something else? See our{' '}
          <Link to="/wellbeing" className="text-teal font-semibold hover:underline">wellbeing programmes</Link>
          {' '}for adults aged 55 and over and young women.
        </p>
      </SectionWrapper>

      {/* Testimonial */}
      <SectionWrapper variant="dark">
        <Testimonial
          quote="I love the running sessions at the track!! I would have never gone on my own, I always felt intimidated and like I would be too slow but the group are amazing so welcoming and they have created such a safe space for women and girls"
          attribution="Sarah, Women's Track Sessions"
        />
      </SectionWrapper>

      {/* Newsletter */}
      <SectionWrapper variant="muted">
        <div className="max-w-xl mx-auto">
          <p className="font-body font-semibold text-[11px] uppercase tracking-[0.08em] text-teal mb-4">Newsletter</p>
          <h2 className="font-display font-extrabold text-h2 text-ink mb-4">Hear about new sessions first</h2>
          <p className="font-body text-base text-ink-light leading-relaxed mb-6">
            Occasional emails about new programmes, events and session changes across Flintshire.
          </p>
          <NewsletterSignup tone="light" label="Newsletter sign-up" />
        </div>
      </SectionWrapper>

      {/* Social strip */}
      <SectionWrapper variant="dark" innerClassName="text-center">
        <p className="font-body font-semibold text-[11px] uppercase tracking-[0.08em] text-teal-light mb-4">Follow our journey</p>
        <h2 className="font-display font-extrabold text-h2 text-white mb-6">
          Stay connected with<br className="hidden md:block" /> the Lift Flintshire community
        </h2>
        <div className="flex justify-center gap-6">
          <a
            href="https://instagram.com/LiftFlintshire"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-body font-semibold text-white/80 hover:text-teal-light transition-colors min-h-[44px]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            Instagram
          </a>
        </div>
      </SectionWrapper>
    </>
  )
}
