import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Packages from '@/components/Packages'
import Process from '@/components/Process'
import About from '@/components/About'
import Booking from '@/components/Booking'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Services />
      <Packages />
      <Process />
      <About />
      <Booking />
      <Footer />
    </main>
  )
}
