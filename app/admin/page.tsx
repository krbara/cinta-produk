import Link from "next/link"
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Package,
  Trophy,
  Users,
} from "lucide-react"
import { products, users, comments, submissions } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"

const stats = [
  { icon: Package, label: "Total produk", value: products.length, hint: "+2 minggu ini" },
  { icon: Users, label: "Pengguna aktif", value: users.length, hint: "+18 minggu ini" },
  { icon: MessageCircle, label: "Komentar pending", value: comments.filter((c) => c.status === "pending").length, hint: "perlu ditinjau" },
  { icon: Trophy, label: "Submission pending", value: submissions.filter((s) => s.status === "pending").length, hint: "perlu ditinjau" },
]

export default function AdminOverviewPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Ringkasan</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Selamat datang, Admin.</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Pantau aktivitas komunitas dan moderasi konten.
          </p>
        </div>
        <Button asChild variant="outline" className="rounded-full">
          <Link href="/admin/comments">
            <Activity className="size-4" />
            Antrian moderasi
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-3xl border border-border/60 bg-card p-5 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-accent text-foreground">
                <s.icon className="size-4" />
              </span>
              <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success-foreground">
                Aktif
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold tracking-tight">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-2 text-[11px] text-muted-foreground">{s.hint}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Link
          href="/admin/products"
          className="group flex flex-col gap-2 rounded-3xl border border-border/60 bg-card p-6 shadow-soft transition-shadow hover:shadow-purple"
        >
          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent">
            <Package className="size-5" />
          </span>
          <p className="text-base font-semibold">Kelola produk</p>
          <p className="text-sm text-muted-foreground">Tambah, edit, atau hapus produk dari katalog.</p>
          <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium">
            Buka
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
        <Link
          href="/admin/comments"
          className="group flex flex-col gap-2 rounded-3xl border border-border/60 bg-card p-6 shadow-soft transition-shadow hover:shadow-purple"
        >
          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent">
            <MessageCircle className="size-5" />
          </span>
          <p className="text-base font-semibold">Moderasi komentar</p>
          <p className="text-sm text-muted-foreground">Setujui atau hapus komentar pengguna.</p>
          <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium">
            Buka
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
        <Link
          href="/admin/challenges"
          className="group flex flex-col gap-2 rounded-3xl border border-border/60 bg-card p-6 shadow-soft transition-shadow hover:shadow-purple"
        >
          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent">
            <Trophy className="size-5" />
          </span>
          <p className="text-base font-semibold">Tinjau tantangan</p>
          <p className="text-sm text-muted-foreground">Setujui submission peserta tantangan.</p>
          <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium">
            Buka
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Aktivitas terbaru</h2>
        </div>
        <ul className="mt-4 divide-y divide-border/60">
          <li className="flex items-center gap-3 py-3 text-sm">
            <span className="inline-flex size-8 items-center justify-center rounded-xl bg-success/15 text-success-foreground">
              <CheckCircle2 className="size-4" />
            </span>
            <span className="flex-1">
              <b>Bayu P.</b> menyelesaikan tantangan &ldquo;Produk Lokal 3 Hari&rdquo;.
            </span>
            <span className="text-xs text-muted-foreground">5 mnt lalu</span>
          </li>
          <li className="flex items-center gap-3 py-3 text-sm">
            <span className="inline-flex size-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700">
              <Clock3 className="size-4" />
            </span>
            <span className="flex-1">
              Komentar baru menunggu peninjauan pada <b>Kopi Gayo Honey Process</b>.
            </span>
            <span className="text-xs text-muted-foreground">12 mnt lalu</span>
          </li>
          <li className="flex items-center gap-3 py-3 text-sm">
            <span className="inline-flex size-8 items-center justify-center rounded-xl bg-accent text-foreground">
              <Package className="size-4" />
            </span>
            <span className="flex-1">
              Produk baru ditambahkan: <b>Tas Rotan Tanah Baru</b>.
            </span>
            <span className="text-xs text-muted-foreground">1 jam lalu</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
