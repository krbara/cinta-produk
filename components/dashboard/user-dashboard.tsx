"use client"

import Image from "next/image"
import Link from "next/link"
import {
  Award,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Heart,
  MessageCircle,
  Settings,
  Sparkles,
  Trophy,
  X,
  Layers,
  ChevronRight,
} from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/site/product-card"
import {
  currentUser,
  products,
  comments as allComments,
  challenges,
  submissions,
  type Product,
} from "@/lib/mock-data"

const stats = [
  { icon: Heart, label: "Produk disukai", value: 12 },
  { icon: MessageCircle, label: "Komentar dikirim", value: 8 },
  { icon: Trophy, label: "Tantangan aktif", value: 2 },
  { icon: Award, label: "Badge dimiliki", value: 5 },
]

const tabs = [
  { icon: Layers, label: "Ringkasan", value: "overview" },
  { icon: Heart, label: "Favorit", value: "likes" },
  { icon: MessageCircle, label: "Komentar", value: "comments" },
  { icon: Trophy, label: "Tantangan", value: "challenges" },
  { icon: Settings, label: "Pengaturan", value: "settings" },
]

export function UserDashboard() {
  const likedProducts = products.slice(0, 4)
  const myComments = allComments.slice(0, 3).map((c) => ({
    ...c,
    productName: products.find((p) => p.id === c.productId)?.name ?? "Produk",
  }))
  const mySubs = submissions.slice(0, 3).map((s) => ({
    ...s,
    challenge: challenges.find((c) => c.id === s.challengeId),
  }))

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Tabs defaultValue="overview">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="rounded-3xl border border-border/60 bg-card/85 p-5 shadow-soft backdrop-blur lg:sticky lg:top-20">
              <div className="flex items-center gap-3">
                <span className="relative size-12 overflow-hidden rounded-2xl ring-2 ring-accent">
                  <Image
                    src={currentUser.avatar || "/placeholder.svg"}
                    alt={currentUser.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{currentUser.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{currentUser.email}</p>
                </div>
              </div>
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium">
                <Sparkles className="size-3 text-primary" />
                Bergabung sejak {currentUser.joined}
              </p>

              <TabsList className="mt-6 flex h-auto w-full flex-col items-stretch gap-1 bg-transparent p-0">
                {tabs.map((it) => (
                  <TabsTrigger
                    key={it.value}
                    value={it.value}
                    className="group justify-start gap-2.5 rounded-xl bg-transparent px-3 py-2.5 text-sm text-muted-foreground transition-colors data-[state=active]:bg-accent data-[state=active]:text-foreground data-[state=active]:shadow-none hover:text-foreground"
                  >
                    <it.icon className="size-4" />
                    <span className="flex-1 text-left">{it.label}</span>
                    <ChevronRight className="size-3.5 opacity-0 transition-opacity group-data-[state=active]:opacity-100" />
                  </TabsTrigger>
                ))}
              </TabsList>

              <Button asChild className="mt-6 w-full rounded-full bg-foreground text-background hover:bg-foreground/90">
                <Link href="/products">Jelajahi produk</Link>
              </Button>
            </div>
          </aside>

          {/* Main column */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border/60 bg-card/80 p-4 shadow-soft backdrop-blur"
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-xl bg-accent text-foreground">
                    <s.icon className="size-4" />
                  </span>
                  <p className="mt-3 text-2xl font-semibold tracking-tight">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <TabsContent value="overview" className="mt-0 space-y-8">
                <div>
                  <SectionHeader title="Aktivitas terbaru" hint="Ringkasan jejakmu di Cinta Lokal." />
                  <div className="grid gap-4 md:grid-cols-3">
                    <ActivityCard
                      icon={Heart}
                      title="12 produk disukai"
                      body="Lihat koleksi favoritmu untuk inspirasi pembelian berikutnya."
                      href="#"
                    />
                    <ActivityCard
                      icon={MessageCircle}
                      title="8 komentar aktif"
                      body="Jaga diskusi tetap hangat — perajin membaca masukanmu."
                      href="#"
                    />
                    <ActivityCard
                      icon={Trophy}
                      title="2 tantangan berjalan"
                      body="Selesaikan untuk mendapat badge & diskon mitra."
                      href="/challenges"
                    />
                  </div>
                </div>

                <div>
                  <SectionHeader title="Tantangan kamu" />
                  <ChallengesList mySubs={mySubs} />
                </div>

                <div>
                  <SectionHeader title="Beberapa favoritmu" />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {likedProducts.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="likes" className="mt-0">
                <SectionHeader title="Produk favorit" hint="Semua produk yang kamu sukai." />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {likedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="comments" className="mt-0">
                <SectionHeader title="Komentarmu" hint="Riwayat diskusi kamu di produk lokal." />
                <ul className="space-y-3">
                  {myComments.map((c) => (
                    <li
                      key={c.id}
                      className="flex gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-soft"
                    >
                      <span className="relative size-9 shrink-0 overflow-hidden rounded-full">
                        <Image src={c.avatar} alt="" fill sizes="36px" className="object-cover" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm">
                            Pada <b>{c.productName}</b>
                          </p>
                          <span className="text-[11px] text-muted-foreground">{c.createdAt}</span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </TabsContent>

              <TabsContent value="challenges" className="mt-0">
                <SectionHeader title="Tantangan diikuti" hint="Status submission dan progress harianmu." />
                <ChallengesList mySubs={mySubs} />
              </TabsContent>

              <TabsContent value="settings" className="mt-0">
                <SectionHeader title="Pengaturan akun" />
                <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
                  <p className="text-sm text-muted-foreground">
                    Pengaturan profil, notifikasi, dan preferensi bahasa akan tersedia segera.
                  </p>
                </div>
              </TabsContent>
            </div>
          </div>
        </div>
      </Tabs>
    </section>
  )
}

function SectionHeader({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="mb-4 flex items-end justify-between">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
    </div>
  )
}

function ActivityCard({
  icon: Icon,
  title,
  body,
  href,
}: {
  icon: typeof Heart
  title: string
  body: string
  href: string
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-2xl border border-border/60 bg-card p-5 shadow-soft transition-shadow hover:shadow-purple"
    >
      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent text-foreground">
        <Icon className="size-5" />
      </span>
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-xs leading-relaxed text-muted-foreground">{body}</p>
      <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-foreground">
        Lihat detail
        <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}

type SubItem = {
  id: string
  challengeId: string
  note: string
  submittedAt: string
  status: "pending" | "approved" | "rejected"
  proof: string
  challenge?: (typeof challenges)[number]
}

function ChallengesList({ mySubs }: { mySubs: SubItem[] }) {
  if (mySubs.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-border bg-card/50 p-10 text-center">
        <p className="text-sm font-medium">Kamu belum ikut tantangan apa pun.</p>
        <Button asChild className="mt-4 rounded-full" variant="outline">
          <Link href="/challenges">Jelajahi tantangan</Link>
        </Button>
      </div>
    )
  }
  return (
    <ul className="space-y-3">
      {mySubs.map((s) => {
        const c = s.challenge
        const statusBadge =
          s.status === "approved" ? (
            <Badge className="rounded-full border-0 bg-success/15 text-success-foreground">
              <CheckCircle2 className="size-3" /> Disetujui
            </Badge>
          ) : s.status === "rejected" ? (
            <Badge variant="destructive" className="rounded-full">
              <X className="size-3" /> Ditolak
            </Badge>
          ) : (
            <Badge className="rounded-full border-0 bg-amber-500/15 text-amber-700">
              <Clock3 className="size-3" /> Menunggu
            </Badge>
          )
        const total = c?.durationDays ?? 7
        const day = s.status === "approved" ? Math.min(2, total) : 1
        return (
          <li
            key={s.id}
            className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-card p-4 shadow-soft md:flex-row md:items-center"
          >
            <span className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl bg-accent md:h-20 md:w-32">
              <Image src={s.proof} alt="" fill sizes="128px" className="object-cover" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold">{c?.title ?? "Tantangan"}</h3>
                {statusBadge}
              </div>
              <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{s.note}</p>
              <div className="mt-3">
                <div className="mb-1 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="size-3" /> Hari {day} / {total}
                  </span>
                  <span>{Math.round((day / total) * 100)}%</span>
                </div>
                <Progress value={(day / total) * 100} className="h-1.5" />
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

// Type guard
type _ = Product
