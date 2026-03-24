import TopBar from '@/components/TopBar'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Testimonials from '@/components/Testimonials'
import Location from '@/components/Location'
import Footer from '@/components/Footer'
import StickyBottomBar from '@/components/StickyBottomBar'

export default function Home() {
  return (
    <main className="min-h-screen">
      <TopBar />
      <Header />
      <Hero />
      <Services />
      <Testimonials />
      <Location />
      <Footer />
      <StickyBottomBar />
    </main>
  )
}

