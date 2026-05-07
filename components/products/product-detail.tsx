"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { ChevronRight, Heart, MapPin, Send, Star, Target, Truck, ShieldCheck, Leaf } from "lucide-react"
import { TiltCard } from "@/components/site/tilt-card"
import { ProductCard } from "@/components/site/product-card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import type { Product, Comment } from "@/lib/mock-data"

export function ProductDetail({
  product,
  comments,
  related,
}: {
  product: Product
  comments: Comment[]
  related: Product[]
}) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(product.likes)
  const [userRating, setUserRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [commentInput, setCommentInput] = useState("")
  const [posted, setPosted] = useState<Comment[]>([])

  const allComments = [...posted, ...comments]

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentInput.trim()) {
      toast.error("Komentar tidak boleh kosong.")
      return
    }
    const newC: Comment = {
      id: `c-new-${Date.now()}`,
      productId: product.id,
      user: "Kamu",
      avatar: "/portrait-indonesian-young-woman-soft-purple-light.jpg",
      body: commentInput.trim(),
      createdAt: "Baru saja",
      status: "approved",
    }
    setPosted((p) => [newC, ...p])
    setCommentInput("")
    toast.success("Komentar terkirim.")
  }

  const handleRate = (n: number) => {
    setUserRating(n)
    toast.success(`Terima kasih! Kamu memberi rating ${n} bintang.`)
  }

  return (
    <>
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Beranda</Link>
          <ChevronRight className="size-3.5" />
          <Link href="/products" className="hover:text-foreground">Produk</Link>
          <ChevronRight className="size-3.5" />
          <span className="truncate text-foreground">{product.name}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6 lg:col-span-7">
            <TiltCard intensity={5}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-card shadow-soft md:aspect-[5/5]">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                {product.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium shadow-soft backdrop-blur">
                    {product.badge}
                  </span>
                )}
              </div>
            </TiltCard>
          </div>

          <div className="md:col-span-6 lg:col-span-5">
            <div className="anim-rise flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <span className="rounded-full bg-accent px-2.5 py-1 text-foreground">{product.category}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" /> {product.region}
              </span>
            </div>
            <h1 className="anim-rise anim-rise-delay-1 mt-4 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
              {product.name}
            </h1>
            <p className="anim-rise anim-rise-delay-2 mt-1 text-sm text-muted-foreground">
              oleh <span className="font-medium text-foreground">{product.brand}</span>
            </p>

            <div className="anim-rise anim-rise-delay-2 mt-4 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "size-4",
                      i < Math.round(product.rating)
                        ? "fill-amber-400 stroke-amber-500"
                        : "stroke-muted-foreground/40",
                    )}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">({product.reviews} ulasan)</span>
            </div>

            <p className="anim-rise anim-rise-delay-3 mt-5 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              {product.shortDescription}
            </p>

            <div className="anim-rise anim-rise-delay-3 mt-7 rounded-3xl border border-border/60 bg-card/80 p-5 shadow-soft backdrop-blur">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Mulai dari</p>
                  <p className="text-3xl font-semibold tracking-tight">{product.price}</p>
                </div>
                <button
                  onClick={() => {
                    setLiked((v) => {
                      setLikeCount((c) => (v ? c - 1 : c + 1))
                      return !v
                    })
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium transition-all hover:scale-105 active:scale-95",
                    liked && "border-primary bg-primary text-primary-foreground",
                  )}
                  aria-pressed={liked}
                >
                  <Heart className={cn("size-4", liked && "fill-current")} />
                  {likeCount.toLocaleString("id-ID")}
                </button>
              </div>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-foreground text-background hover:bg-foreground/90 shadow-purple"
                >
                  <Link href="/challenges">
                    <Target className="size-4" />
                    Join Challenge
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full">
                  Hubungi perajin
                </Button>
              </div>
            </div>

            <ul className="anim-rise anim-rise-delay-4 mt-6 grid grid-cols-3 gap-3 text-center text-xs">
              <li className="rounded-2xl border border-border/60 bg-background/70 p-3 shadow-soft backdrop-blur">
                <Truck className="mx-auto size-4 text-primary" />
                <span className="mt-1.5 block font-medium">Kirim seluruh ID</span>
              </li>
              <li className="rounded-2xl border border-border/60 bg-background/70 p-3 shadow-soft backdrop-blur">
                <ShieldCheck className="mx-auto size-4 text-primary" />
                <span className="mt-1.5 block font-medium">Otentik & terkurasi</span>
              </li>
              <li className="rounded-2xl border border-border/60 bg-background/70 p-3 shadow-soft backdrop-blur">
                <Leaf className="mx-auto size-4 text-primary" />
                <span className="mt-1.5 block font-medium">Mendukung UMKM</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Brand story */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border/60 bg-accent/30 p-7 md:p-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Cerita di balik karya</p>
          <h2 className="mt-3 max-w-2xl text-balance text-2xl font-semibold leading-snug md:text-3xl">
            Dari tangan {product.brand} di {product.region}.
          </h2>
          <p className="mt-4 max-w-3xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            {product.story}
          </p>
        </div>
      </section>

      {/* Rating + Comments */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="text-xl font-semibold">Beri rating produk ini</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Pendapatmu membantu komunitas dan perajin terus berkembang.
            </p>
            <div className="mt-5 inline-flex items-center gap-1 rounded-2xl border border-border/60 bg-card p-3 shadow-soft">
              {Array.from({ length: 5 }).map((_, i) => {
                const n = i + 1
                const active = n <= (hover || userRating)
                return (
                  <button
                    key={n}
                    onMouseEnter={() => setHover(n)}
                    onMouseLeave={() => setHover(0)}
                    onClick={() => handleRate(n)}
                    aria-label={`Beri ${n} bintang`}
                    className="rounded-md p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={cn(
                        "size-7 transition-colors",
                        active ? "fill-amber-400 stroke-amber-500" : "stroke-muted-foreground/40",
                      )}
                    />
                  </button>
                )
              })}
            </div>
            {userRating > 0 && (
              <p className="mt-3 text-sm font-medium text-foreground">
                Kamu memberi {userRating} dari 5 bintang.
              </p>
            )}
          </div>

          <div className="md:col-span-7">
            <h3 className="text-xl font-semibold">Diskusi & ulasan</h3>
            <form
              onSubmit={handleComment}
              className="mt-4 rounded-3xl border border-border/60 bg-card/80 p-4 shadow-soft backdrop-blur"
            >
              <Textarea
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Bagikan pengalamanmu dengan produk ini…"
                className="min-h-[88px] resize-none rounded-2xl border-0 bg-transparent text-sm focus-visible:ring-0"
              />
              <div className="flex items-center justify-between border-t border-border/60 pt-3">
                <p className="text-[11px] text-muted-foreground">
                  Komentar ditinjau singkat sebelum tampil bagi semua orang.
                </p>
                <Button
                  type="submit"
                  size="sm"
                  className="rounded-full bg-foreground text-background hover:bg-foreground/90"
                >
                  <Send className="size-3.5" />
                  Kirim
                </Button>
              </div>
            </form>

            <ul className="mt-5 space-y-4">
              {allComments.length === 0 && (
                <li className="rounded-2xl border border-dashed border-border bg-card/50 p-6 text-center text-sm text-muted-foreground">
                  Belum ada ulasan. Jadilah yang pertama!
                </li>
              )}
              {allComments.map((c) => (
                <li
                  key={c.id}
                  className="flex gap-3 rounded-2xl border border-border/60 bg-card/80 p-4 shadow-soft backdrop-blur"
                >
                  <span className="relative size-9 shrink-0 overflow-hidden rounded-full">
                    <Image src={c.avatar} alt="" fill sizes="36px" className="object-cover" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold">{c.user}</p>
                      <span className="text-[11px] text-muted-foreground">{c.createdAt}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <h3 className="text-xl font-semibold">Mungkin kamu suka</h3>
            <Link href="/products" className="text-sm text-muted-foreground hover:text-foreground">
              Lihat lainnya
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
