import { usePageTitle } from '../usePageTitle'
import About from '../sections/About'
import BlogPreview from '../sections/BlogPreview'
import Contact from '../sections/Contact'
import Fleet from '../sections/Fleet'
import Hero from '../sections/Hero'
import Method from '../sections/Method'
import MobileWorkshop from '../sections/MobileWorkshop'
import Services from '../sections/Services'

export default function Home() {
  usePageTitle()
  return (
    <>
      <Hero />
      <Services />
      <Method />
      <About />
      <MobileWorkshop />
      <Fleet />
      <BlogPreview />
      <Contact />
    </>
  )
}
