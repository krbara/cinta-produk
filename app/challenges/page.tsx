import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { ChallengeBoard } from "@/components/challenges/challenge-board"

export const metadata = {
  title: "Tantangan — Cinta Lokal",
}

export default function ChallengesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="relative bg-aurora pb-10 pt-12 md:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="anim-rise inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">
            Tantangan komunitas
          </span>
          <h1 className="anim-rise anim-rise-delay-1 mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Ubah satu kebiasaan, satu hari, satu produk lokal.
          </h1>
          <p className="anim-rise anim-rise-delay-2 mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            Pilih tantangan, ikut, lalu submit bukti perjalananmu. Kumpulkan badge,
            inspirasi orang lain, dan jadi bagian dari gerakan.
          </p>
        </div>
      </section>
      <ChallengeBoard />
      <Footer />
    </main>
  )
}
