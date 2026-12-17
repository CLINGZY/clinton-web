import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import WhatsAppButton from './components/WhatsAppButton'
import IntroSection from './sections/IntroSection'
import WorkSection from './sections/WorkSection'
import ApproachSection from './sections/ApproachSection'
import ContactSection from './sections/ContactSection'

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <IntroSection />
        <WorkSection />
        <ApproachSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  )
}

export default App