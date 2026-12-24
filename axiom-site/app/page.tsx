import { SiteHeader, SiteFooter } from './_components/SiteChrome'
import { Hero } from './_sections/Hero'
import { HowItWorks } from './_sections/HowItWorks'
import { SeeIt } from './_sections/SeeIt'
import { Evolution } from './_sections/Evolution'
import { Limits } from './_sections/Limits'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <HowItWorks />
        <SeeIt />
        <Evolution />
        <Limits />
      </main>
      <SiteFooter />
    </>
  )
}
