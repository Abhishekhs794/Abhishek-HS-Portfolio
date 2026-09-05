import { IntroOverlay } from '@/components/intro-overlay'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Projects } from '@/components/projects'
import { Education } from '@/components/education'
import { LearningJourney } from '@/components/learning-journey'
import { Certifications } from '@/components/certifications'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <IntroOverlay />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <LearningJourney />
        <Certifications />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}

