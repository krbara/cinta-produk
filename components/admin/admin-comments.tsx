"use client"

import Image from "next/image"
import { useState } from "react"
import { Check, Trash2, MessageCircle } from "lucide-react"
import { comments as initial, products, type Comment } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const tabs = ["pending", "approved"] as const
type Tab = (typeof tabs)[number]

export function AdminComments() {
  const [list, setList] = useState<Comment[]>(initial)
  const [tab, setTab] = useState<Tab>("pending")

  const counts = {
    pending: list.filter((c) => c.status === "pending").length,
    approved: list.filter((c) => c.status === "approved").length,
  }

  const filtered = list.filter((c) => c.status === tab)

  const onApprove = (id: string) => {
    setList((l) => l.map((c) => (c.id === id ? { ...c, status: "approved" } : c)))
    toast.success("Komentar disetujui.")
  }
  const onDelete = (id: string) => {
    setList((l) => l.filter((c) => c.id !== id))
    toast.success("Komentar dihapus.")
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Moderasi</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Komentar</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Setujui atau hapus komentar pengguna untuk menjaga diskusi tetap sehat.
        </p>
      </div>

      <div className="flex gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium capitalize transition-colors",
              tab === t
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {t === "pending" ? "Menunggu" : "Disetujui"}
            <span className="ml-1.5 text-[11px] opacity-70">({counts[t]})</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card/50 p-14 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent">
            <MessageCircle className="size-5" />
          </span>
          <p className="mt-3 text-sm font-medium">Tidak ada komentar di kategori ini.</p>
          <p className="mt-1 text-xs text-muted-foreground">Komentar baru akan muncul di sini.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((c) => {
            const product = products.find((p) => p.id === c.productId)
            return (
              <li
                key={c.id}
                className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-soft md:flex-row md:items-start"
              >
                <span className="relative size-10 shrink-0 overflow-hidden rounded-full">
                  <Image src={c.avatar} alt="" fill sizes="40px" className="object-cover" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold">{c.user}</p>
                    <span className="text-xs text-muted-foreground">• {c.createdAt}</span>
                    {product && (
                      <Badge variant="secondary" className="rounded-full bg-accent/70 text-foreground">
                        {product.name}
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
                <div className="flex items-center gap-2">
                  {c.status === "pending" && (
                    <Button
                      size="sm"
                      onClick={() => onApprove(c.id)}
                      className="rounded-full bg-foreground text-background hover:bg-foreground/90"
                    >
                      <Check className="size-4" />
                      Setujui
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDelete(c.id)}
                    className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                    Hapus
                  </Button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
