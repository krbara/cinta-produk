import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaJoin() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-foreground p-10 text-background shadow-purple md:p-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-primary/40 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
        />
        <div className="relative grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-background/70">
              Bergabung gratis
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              Mulai cerita cintamu untuk produk Indonesia hari ini.
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-background/75 md:text-base">
              Buat akun, jelajahi katalog, dan ikut tantangan. Satu langkah kecil
              jadi rasa bangga yang besar.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-background px-6 text-foreground hover:bg-background/90"
            >
              <Link href="/register">
                Buat akun
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="rounded-full text-background hover:bg-background/10 hover:text-background"
            >
              <Link href="/products">Lihat produk</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
