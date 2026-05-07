"use client"

import Image from "next/image"
import { useState } from "react"
import { Award, CalendarDays, CheckCircle2, Clock3, Image as ImageIcon, Send, Trophy, Users, X, AlertCircle } from "lucide-react"
import { TiltCard } from "@/components/site/tilt-card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { challenges as initial, submissions as initSubs } from "@/lib/mock-data"
import type { Challenge, Submission } from "@/lib/mock-data"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

type Joined = Record<string, { day: number; status: "pending" | "approved" | "rejected" | null; note: string }>

export function ChallengeBoard() {
  const [joined, setJoined] = useState<Joined>({})
  const [openId, setOpenId] = useState<string | null>(null)
  const [note, setNote] = useState("")
  const [subs, setSubs] = useState<Submission[]>(initSubs)

  const onJoin = (c: Challenge) => {
    setJoined((p) => ({ ...p, [c.id]: { day: 1, status: null, note: "" } }))
    toast.success(`Kamu bergabung dalam "${c.title}"!`)
  }

  const onSubmit = (c: Challenge) => {
    if (!note.trim()) {
      toast.error("Tulis catatan singkat tentang bukti kamu.")
      return
    }
    const newSub: Submission = {
      id: `s-new-${Date.now()}`,
      challengeId: c.id,
      user: "Kamu",
      avatar: "/portrait-indonesian-young-woman-soft-purple-light.jpg",
      proof: "/local-product-photo-proof-soft-light-minimal.jpg",
      note: note.trim(),
      submittedAt: "Baru saja",
      status: "pending",
    }
    setSubs((s) => [newSub, ...s])
    setJoined((p) => ({
      ...p,
      [c.id]: {
        day: Math.min((p[c.id]?.day ?? 0) + 1, c.durationDays),
        status: "pending",
        note: note.trim(),
      },
    }))
    setNote("")
    setOpenId(null)
    toast.success("Bukti tantangan terkirim, menunggu peninjauan.")
  }

  const activeChallenge = openId ? initial.find((c) => c.id === openId) ?? null : null
  const myStatusBadge = (status: "pending" | "approved" | "rejected" | null) => {
    if (status === "approved")
      return (
        <Badge className="rounded-full bg-success/15 text-success-foreground border-0">
          <CheckCircle2 className="size-3" /> Disetujui
        </Badge>
      )
    if (status === "rejected")
      return (
        <Badge variant="destructive" className="rounded-full">
          <X className="size-3" /> Ditolak
        </Badge>
      )
    if (status === "pending")
      return (
        <Badge className="rounded-full border-0 bg-amber-500/15 text-amber-700">
          <Clock3 className="size-3" /> Menunggu
        </Badge>
      )
    return null
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
      <div className="grid gap-6 md:grid-cols-3">
        {initial.map((c, i) => {
          const j = joined[c.id]
          const progress = j ? Math.round((j.day / c.durationDays) * 100) : 0
          return (
            <TiltCard
              key={c.id}
              intensity={4}
              className={`anim-rise anim-rise-delay-${(i % 3) + 1}`}
            >
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft">
                <div className="relative aspect-[5/3] overflow-hidden bg-accent">
                  <Image
                    src={c.cover || "/placeholder.svg"}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                    <Badge className="rounded-full border-0 bg-foreground/85 px-2.5 text-[11px] text-background backdrop-blur">
                      <CalendarDays className="size-3" />
                      {c.durationDays} hari
                    </Badge>
                    {j && myStatusBadge(j.status)}
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="text-balance text-lg font-semibold leading-snug">
                    {c.title}
                  </h3>
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {c.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Users className="size-3.5" /> {c.participants.toLocaleString("id-ID")} peserta
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Trophy className="size-3.5" /> {c.reward}
                    </span>
                  </div>

                  {j ? (
                    <div className="mt-2 space-y-2 rounded-2xl border border-border/60 bg-accent/30 p-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium">
                          Hari {j.day} / {c.durationDays}
                        </span>
                        <span className="text-muted-foreground">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-1.5" />
                    </div>
                  ) : null}

                  <div className="mt-auto flex items-center gap-2 pt-2">
                    {!j ? (
                      <Button
                        onClick={() => onJoin(c)}
                        className="flex-1 rounded-full bg-foreground text-background hover:bg-foreground/90"
                      >
                        <Award className="size-4" />
                        Ikut Tantangan
                      </Button>
                    ) : (
                      <>
                        <Button
                          onClick={() => setOpenId(c.id)}
                          className="flex-1 rounded-full bg-foreground text-background hover:bg-foreground/90"
                          disabled={j.day >= c.durationDays && j.status === "approved"}
                        >
                          <Send className="size-4" />
                          Submit Bukti
                        </Button>
                        <Button variant="outline" size="icon" className="rounded-full" aria-label="Detail">
                          <CheckCircle2 className="size-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            </TiltCard>
          )
        })}
      </div>

      {/* Recent submissions */}
      <div className="mt-14">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Bukti dari komunitas</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Cerita peserta lain yang sedang menjalani tantangan.
            </p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subs.slice(0, 6).map((s) => (
            <article
              key={s.id}
              className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft"
            >
              <div className="relative aspect-[5/3] bg-accent">
                <Image src={s.proof || "/placeholder.svg"} alt="" fill sizes="33vw" className="object-cover" />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-3">
                  <span className="relative size-8 overflow-hidden rounded-full">
                    <Image src={s.avatar} alt="" fill sizes="32px" className="object-cover" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{s.user}</p>
                    <p className="text-[11px] text-muted-foreground">{s.submittedAt}</p>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium",
                      s.status === "approved" && "bg-success/15 text-success-foreground",
                      s.status === "pending" && "bg-amber-500/15 text-amber-700",
                      s.status === "rejected" && "bg-destructive/15 text-destructive",
                    )}
                  >
                    {s.status === "approved" && <CheckCircle2 className="size-3" />}
                    {s.status === "pending" && <Clock3 className="size-3" />}
                    {s.status === "rejected" && <AlertCircle className="size-3" />}
                    {s.status === "approved" ? "Disetujui" : s.status === "pending" ? "Menunggu" : "Ditolak"}
                  </span>
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{s.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Submit proof dialog */}
      <Dialog open={!!openId} onOpenChange={(v) => !v && setOpenId(null)}>
        <DialogContent className="rounded-3xl">
          <DialogHeader>
            <DialogTitle>Submit bukti tantangan</DialogTitle>
            <DialogDescription>
              Ceritakan singkat dan unggah bukti (gambar/teks). Tim akan meninjau dalam 1×24 jam.
            </DialogDescription>
          </DialogHeader>

          {activeChallenge && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-border/60 bg-accent/30 p-4 text-sm">
                <p className="font-semibold">{activeChallenge.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Durasi {activeChallenge.durationDays} hari • Hadiah: {activeChallenge.reward}
                </p>
              </div>

              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border/70 bg-background/60 p-6 text-center transition-colors hover:border-primary/50 hover:bg-accent/30">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent text-foreground">
                  <ImageIcon className="size-5" />
                </span>
                <span className="text-sm font-medium">Unggah bukti foto</span>
                <span className="text-xs text-muted-foreground">PNG, JPG hingga 5MB (placeholder)</span>
                <input type="file" className="hidden" />
              </label>

              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="proof-note">
                  Catatan
                </label>
                <Textarea
                  id="proof-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Hari ke-1: aku mengganti kopi sachet dengan Kopi Gayo…"
                  className="min-h-[88px] rounded-2xl"
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpenId(null)} className="rounded-full">
              Batal
            </Button>
            <Button
              onClick={() => activeChallenge && onSubmit(activeChallenge)}
              className="rounded-full bg-foreground text-background hover:bg-foreground/90"
            >
              <Send className="size-4" />
              Kirim bukti
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
