import { SiteHeader } from '@/components/site/site-header'
import { Hero } from '@/components/site/hero'
import { GameSection } from '@/components/site/game-section'
import { AboutSection } from '@/components/site/about-section'
import { SiteFooter } from '@/components/site/site-footer'

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <GameSection />
        <AboutSection />
      </main>
      <SiteFooter />
    </>
  )
}
