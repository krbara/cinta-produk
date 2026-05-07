"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, Star, ArrowUpRight } from "lucide-react"
import { useState } from "react"
import { TiltCard } from "./tilt-card"
import type { Product } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(product.likes)

  const toggleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setLiked((v) => {
      setLikeCount((c) => (v ? c - 1 : c + 1))
      return !v
    })
  }

  return (
    <TiltCard className="group h-full" innerClassName="h-full">
      <Link
        href={`/products/${product.slug}`}
        className="group/card flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft transition-shadow hover:shadow-purple"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-accent/40">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            priority={priority}
            className="object-cover transition-transform duration-700 group-hover/card:scale-[1.04]"
          />
          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            {product.badge ? (
              <Badge className="rounded-full border-0 bg-background/85 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-soft backdrop-blur">
                {product.badge}
              </Badge>
            ) : (
              <span />
            )}
            <button
              onClick={toggleLike}
              aria-pressed={liked}
              aria-label={liked ? "Batal suka" : "Suka produk"}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-soft backdrop-blur transition-all hover:scale-105 active:scale-95",
                liked && "bg-primary/95 text-primary-foreground",
              )}
            >
              <Heart className={cn("size-4", liked && "fill-current")} />
            </button>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-foreground/15 to-transparent" />
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium shadow-soft backdrop-blur">
            <Star className="size-3.5 fill-amber-400 stroke-amber-500" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">({product.reviews})</span>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            <span>{product.category}</span>
            <span className="truncate">{product.region}</span>
          </div>
          <div>
            <h3 className="text-[15px] font-semibold leading-snug text-balance">
              {product.name}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">{product.brand}</p>
          </div>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {product.shortDescription}
          </p>
          <div className="mt-auto flex items-end justify-between pt-2">
            <div>
              <p className="text-[11px] text-muted-foreground">Mulai dari</p>
              <p className="text-base font-semibold">{product.price}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Heart className="size-3.5" />
                {likeCount.toLocaleString("id-ID")}
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5">
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </TiltCard>
  )
}
