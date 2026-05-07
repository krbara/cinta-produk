"use client"

import { useMemo, useState } from "react"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { products } from "@/lib/mock-data"
import { ProductCard } from "@/components/site/product-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

const categories = ["Semua", "Fashion", "Kuliner", "Kriya", "Kecantikan", "Teknologi"] as const

export function ProductCatalog() {
  const [q, setQ] = useState("")
  const [cat, setCat] = useState<(typeof categories)[number]>("Semua")
  const [sort, setSort] = useState<"populer" | "rating" | "termurah" | "termahal">("populer")

  const filtered = useMemo(() => {
    let list = [...products]
    if (cat !== "Semua") list = list.filter((p) => p.category === cat)
    if (q.trim()) {
      const k = q.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(k) ||
          p.brand.toLowerCase().includes(k) ||
          p.region.toLowerCase().includes(k),
      )
    }
    const num = (s: string) => Number(s.replace(/[^\d]/g, ""))
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating)
    else if (sort === "populer") list.sort((a, b) => b.likes - a.likes)
    else if (sort === "termurah") list.sort((a, b) => num(a.price) - num(b.price))
    else if (sort === "termahal") list.sort((a, b) => num(b.price) - num(a.price))
    return list
  }, [q, cat, sort])

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-border/60 bg-card/80 p-4 shadow-soft backdrop-blur md:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari produk, brand, atau daerah…"
              className="h-11 rounded-xl pl-9"
            />
            {q && (
              <button
                onClick={() => setQ("")}
                aria-label="Reset pencarian"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-muted-foreground md:hidden" />
            <Select value={sort} onValueChange={(v) => setSort(v as typeof sort)}>
              <SelectTrigger className="h-11 w-full rounded-xl md:w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="populer">Paling populer</SelectItem>
                <SelectItem value="rating">Rating tertinggi</SelectItem>
                <SelectItem value="termurah">Harga termurah</SelectItem>
                <SelectItem value="termahal">Harga termahal</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                cat === c
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
        <p>
          Menampilkan <b className="text-foreground">{filtered.length}</b> dari {products.length} produk
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-border bg-card/60 p-14 text-center">
          <h3 className="text-lg font-semibold">Belum ada produk yang cocok</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Coba ubah kata kunci atau pilih kategori lain.
          </p>
          <Button
            onClick={() => {
              setQ("")
              setCat("Semua")
            }}
            className="mt-5 rounded-full"
            variant="outline"
          >
            Reset filter
          </Button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <div key={p.id} className={`anim-rise anim-rise-delay-${(i % 4) + 1}`}>
              <ProductCard product={p} priority={i < 4} />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
