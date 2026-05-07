import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { ProductCatalog } from "@/components/products/product-catalog"

export const metadata = {
  title: "Katalog Produk Lokal — Cinta Lokal",
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="relative bg-aurora pb-10 pt-12 md:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="anim-rise inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">
            Katalog
          </span>
          <h1 className="anim-rise anim-rise-delay-1 mt-4 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Jelajahi karya nusantara.
          </h1>
          <p className="anim-rise anim-rise-delay-2 mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            Pilih kategori, daerah, atau urutkan favorit komunitas — semua produk
            dikurasi dari perajin dan UMKM lokal Indonesia.
          </p>
        </div>
      </section>
      <ProductCatalog />
      <Footer />
    </main>
  )
}
