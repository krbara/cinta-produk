"use client"

import Image from "next/image"
import { useState } from "react"
import { Check, X, Trophy, CheckCircle2, Clock3, AlertCircle } from "lucide-react"
import { submissions as initial, challenges, type Submission } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const tabs = ["pending", "approved", "rejected"] as const
type Tab = (typeof tabs)[number]

export function AdminChallenges() {
  const [list, setList] = useState<Submission[]>(initial)
  const [tab, setTab] = useState<Tab>("pending")

  const counts = {
    pending: list.filter((s) => s.status === "pending").length,
    approved: list.filter((s) => s.status === "approved").length,
    rejected: list.filter((s) => s.status === "rejected").length,
  }

  const filtered = list.filter((s) => s.status === tab)

  const setStatus = (id: string, status: Submission["status"]) => {
    setList((l) => l.map((s) => (s.id === id ? { ...s, status } : s)))
    toast.success(status === "approved" ? "Submission disetujui." : "Submission ditolak.")
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Moderasi tantangan</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Submission tantangan</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Tinjau bukti yang dikirim peserta tantangan komunitas.
          </p>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card px-4 py-2 shadow-soft">
          <p className="text-xs text-muted-foreground">Total submission</p>
          <p className="text-lg font-semibold tracking-tight">{list.length}</p>
        </div>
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
            {t === "pending" ? "Menunggu" : t === "approved" ? "Disetujui" : "Ditolak"}
            <span className="ml-1.5 text-[11px] opacity-70">({counts[t]})</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card/50 p-14 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent">
            <Trophy className="size-5" />
          </span>
          <p className="mt-3 text-sm font-medium">Belum ada submission di kategori ini.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((s) => {
            const challenge = challenges.find((c) => c.id === s.challengeId)
            const statusBadge =
              s.status === "approved" ? (
                <Badge className="rounded-full border-0 bg-success/15 text-success-foreground">
                  <CheckCircle2 className="size-3" /> Disetujui
                </Badge>
              ) : s.status === "rejected" ? (
                <Badge variant="destructive" className="rounded-full">
                  <AlertCircle className="size-3" /> Ditolak
                </Badge>
              ) : (
                <Badge className="rounded-full border-0 bg-amber-500/15 text-amber-700">
                  <Clock3 className="size-3" /> Menunggu
                </Badge>
              )
            return (
              <article
                key={s.id}
                className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft"
              >
                <div className="relative aspect-[5/3] bg-accent">
                  <Image src={s.proof} alt="" fill sizes="33vw" className="object-cover" />
                </div>
                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2">
                      <span className="relative size-8 overflow-hidden rounded-full">
                        <Image src={s.avatar} alt="" fill sizes="32px" className="object-cover" />
                      </span>
                      <span className="text-sm font-semibold">{s.user}</span>
                    </span>
                    {statusBadge}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Tantangan: <b className="text-foreground">{challenge?.title ?? "—"}</b>
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.note}</p>
                  <div className="flex items-center justify-between border-t border-border/60 pt-3">
                    <span className="text-[11px] text-muted-foreground">{s.submittedAt}</span>
                    {s.status === "pending" && (
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setStatus(s.id, "rejected")}
                          className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                          <X className="size-4" />
                          Tolak
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => setStatus(s.id, "approved")}
                          className="rounded-full bg-foreground text-background hover:bg-foreground/90"
                        >
                          <Check className="size-4" />
                          Setujui
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
