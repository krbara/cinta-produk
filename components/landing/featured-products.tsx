import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/site/product-card"
import { products, featuredProductIds } from "@/lib/mock-data"

export function FeaturedProducts() {
  const featured = featuredProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as typeof products

  return (
    <section id="featured" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Pilihan Editor
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Karya nusantara yang kami banggakan minggu ini.
          </h2>
          <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            Setiap produk membawa cerita perajin, daerah, dan tradisi.
            Pilih dengan hati, dukung dengan klik.
          </p>
        </div>
        <Button asChild variant="ghost" className="rounded-full">
          <Link href="/products" className="group">
            Lihat semua produk
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((p, i) => (
          <div key={p.id} className={`anim-rise anim-rise-delay-${(i % 4) + 1}`}>
            <ProductCard product={p} priority={i < 2} />
          </div>
        ))}
      </div>
    </section>
  )
}
