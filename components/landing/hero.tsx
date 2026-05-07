import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Sparkles, MapPin, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TiltCard } from "@/components/site/tilt-card"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-aurora pb-24 pt-12 md:pb-32">
      {/* Decorative blurred orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-primary/30 blur-3xl anim-float"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-accent/60 blur-3xl anim-float"
        style={{ animationDelay: "1.4s" }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-10 sm:px-6 md:grid-cols-12 md:pt-16 lg:px-8">
        <div className="md:col-span-7 lg:col-span-7">
          <span className="anim-rise inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs font-medium text-foreground shadow-soft backdrop-blur">
            <Sparkles className="size-3.5 text-primary" />
            Platform edukasi sipil • Edisi 2026
          </span>
          <h1 className="anim-rise anim-rise-delay-1 mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Bangga Menggunakan{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-br from-foreground via-foreground to-primary bg-clip-text text-transparent">
                Produk Lokal
              </span>
              <span
                aria-hidden
                className="absolute -inset-x-2 -bottom-1 -z-10 h-3 rounded-full bg-accent/80"
              />
            </span>{" "}
            Indonesia.
          </h1>
          <p className="anim-rise anim-rise-delay-2 mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Jelajahi cerita di balik karya perajin nusantara, dukung dengan
            klik, dan ikut tantangan harian — satu langkah kecil yang membentuk
            kebiasaan besar untuk negeri.
          </p>

          <div className="anim-rise anim-rise-delay-3 mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="group rounded-full bg-foreground px-6 text-background hover:bg-foreground/90 shadow-purple"
            >
              <Link href="/products">
                Explore Produk
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-border bg-background/80 px-6 backdrop-blur"
            >
              <Link href="/challenges">Ikut Tantangan</Link>
            </Button>
          </div>

          <div className="anim-rise anim-rise-delay-4 mt-10 flex items-center gap-5">
            <div className="flex -space-x-2">
              {[
                "/placeholder.svg?height=200&width=200",
                "/placeholder.svg?height=200&width=200",
                "/placeholder.svg?height=200&width=200",
                "/placeholder.svg?height=200&width=200",
              ].map((src, idx) => (
                <span
                  key={idx}
                  className="relative inline-block size-9 overflow-hidden rounded-full ring-2 ring-background"
                >
                  <Image src={src} alt="" fill sizes="36px" className="object-cover" />
                </span>
              ))}
            </div>
            <div className="text-sm">
              <p className="font-semibold">12.480+ pencinta produk lokal</p>
              <p className="text-muted-foreground">aktif berkampanye bulan ini</p>
            </div>
          </div>
        </div>

        {/* Hero visual: stacked tilt cards */}
        <div className="relative md:col-span-5 lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <TiltCard className="anim-rise absolute inset-0" intensity={8}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-card ring-glow">
                <Image
                  src="/images/hero/hero-batik.jpg"
                  alt="Batik Indonesia"
                  fill
                  priority
                  sizes="(min-width: 1024px) 28rem, 80vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/55 via-foreground/10 to-transparent p-6 pt-20">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-background/90">
                    <MapPin className="size-3.5" />
                    Sumba, NTT
                  </div>
                  <p className="mt-1 text-balance text-lg font-semibold leading-snug text-background">
                    21 hari membuat sehelai cerita.
                  </p>
                </div>
              </div>
            </TiltCard>

            {/* Floating rating chip */}
            <div className="anim-rise anim-rise-delay-2 absolute -left-6 bottom-10 hidden md:block">
              <div className="flex items-center gap-3 rounded-2xl bg-background/95 p-3 pr-4 shadow-purple ring-1 ring-border/60 backdrop-blur">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent">
                  <Star className="size-5 fill-amber-400 stroke-amber-500" />
                </span>
                <div className="text-sm">
                  <p className="font-semibold leading-tight">4.9 / 5.0</p>
                  <p className="text-xs text-muted-foreground">Rating perajin</p>
                </div>
              </div>
            </div>

            {/* Floating like chip */}
            <div className="anim-rise anim-rise-delay-3 absolute -right-4 top-10 hidden md:block">
              <div className="flex items-center gap-3 rounded-2xl bg-foreground p-3 pr-4 text-background shadow-purple">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-background/15">
                  <Sparkles className="size-5" />
                </span>
                <div className="text-sm">
                  <p className="font-semibold leading-tight">+1.204 cinta</p>
                  <p className="text-xs text-background/70">minggu ini</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
