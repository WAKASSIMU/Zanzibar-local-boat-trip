import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ToursSection } from "@/components/tours-section"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"
import { AboutSection } from "@/components/about-section"
import { TransferSection } from "@/components/transfer-section"
import { ImageMarquee } from "@/components/image-marquee"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ToursSection />
      <ImageMarquee />
      <WhyChooseUsSection />
      <AboutSection />
      <TransferSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
