import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/landing/hero"
import { FeaturedProducts } from "@/components/landing/featured-products"
import { CampaignBanner } from "@/components/landing/campaign-banner"
import { Storytelling } from "@/components/landing/storytelling"
import { ImpactStats } from "@/components/landing/impact-stats"
import { CtaJoin } from "@/components/landing/cta-join"

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <ImpactStats />
      <FeaturedProducts />
      <CampaignBanner />
      <Storytelling />
      <CtaJoin />
      <Footer />
    </main>
  )
}
