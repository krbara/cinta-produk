import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Flag, Trophy, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CampaignBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-gradient-to-br from-accent/80 via-background to-accent/40 p-8 shadow-soft md:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl anim-float"
        />
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-foreground/90 px-3 py-1 text-xs font-medium text-background">
              <Flag className="size-3.5" />
              Kampanye Aktif
            </span>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              Gunakan produk lokal selama 3 hari, rasakan dampaknya.
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              Tantangan singkat untuk mengubah satu kebiasaan harian. Submit
              bukti, dapat badge, dan jadi bagian dari komunitas yang bergerak.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <span className="inline-flex items-center gap-2">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-background shadow-soft">
                  <Users className="size-4 text-primary" />
                </span>
                <span><b>1.284</b> peserta aktif</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-background shadow-soft">
                  <Trophy className="size-4 text-primary" />
                </span>
                <span>Badge + diskon mitra</span>
              </span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-foreground text-background hover:bg-foreground/90"
              >
                <Link href="/challenges">
                  Ikut Tantangan
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="rounded-full">
                <Link href="/challenges">Pelajari aturan</Link>
              </Button>
            </div>
          </div>
          <div className="relative md:col-span-5">
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl bg-background shadow-purple">
              <Image
                src="/images/banners/campaign-banner.jpg"
                alt="Kampanye produk lokal Indonesia"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
