import { AboutSnapshot } from "@/components/home/about-snapshot"
import { ClientsSection } from "@/components/home/clients-section"
import { CtaBanner } from "@/components/home/cta-banner"
import { FeaturedProjects } from "@/components/home/featured-projects"
import { HeroSection } from "@/components/home/hero-section"
import { ServicesPreview } from "@/components/home/services-preview"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSnapshot />
      <ServicesPreview />
      <FeaturedProjects />
      <ClientsSection />
      <CtaBanner />
    </>
  )
}
