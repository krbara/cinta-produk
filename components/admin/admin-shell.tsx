"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  Bell,
  LayoutDashboard,
  MessageCircle,
  Package,
  Search,
  Trophy,
  Users,
  ArrowLeft,
} from "lucide-react"
import { Logo } from "@/components/site/logo"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { currentUser } from "@/lib/mock-data"

const items = [
  { href: "/admin", label: "Ringkasan", icon: LayoutDashboard },
  { href: "/admin/products", label: "Produk", icon: Package },
  { href: "/admin/users", label: "Pengguna", icon: Users },
  { href: "/admin/comments", label: "Komentar", icon: MessageCircle },
  { href: "/admin/challenges", label: "Tantangan", icon: Trophy },
]

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <div className="min-h-screen bg-aurora">
      <div className="mx-auto grid min-h-screen max-w-[1500px] grid-cols-1 lg:grid-cols-[260px_1fr]">
        <aside className="hidden border-r border-border/60 bg-sidebar/85 p-5 backdrop-blur lg:block">
          <Logo />
          <Button asChild variant="ghost" size="sm" className="mt-5 w-full justify-start rounded-xl text-muted-foreground">
            <Link href="/">
              <ArrowLeft className="size-4" />
              Kembali ke situs
            </Link>
          </Button>

          <p className="mt-6 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Manajemen
          </p>
          <nav className="mt-2 flex flex-col gap-1">
            {items.map((it) => {
              const active = pathname === it.href
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={cn(
                    "group inline-flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors",
                    active
                      ? "bg-accent text-foreground shadow-soft"
                      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                  )}
                >
                  <it.icon className="size-4" />
                  {it.label}
                </Link>
              )
            })}
          </nav>

          <div className="mt-8 rounded-2xl border border-border/60 bg-card p-4 shadow-soft">
            <p className="text-sm font-semibold">Tips</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Tinjau komentar dan submission tantangan setiap hari untuk menjaga
              kualitas komunitas.
            </p>
          </div>
        </aside>

        <div className="flex flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border/60 bg-background/70 px-4 backdrop-blur md:px-8">
            <div className="lg:hidden">
              <Logo />
            </div>
            <div className="relative hidden flex-1 max-w-md md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari produk, pengguna, atau komentar…"
                className="h-10 rounded-full pl-9"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button size="icon" variant="ghost" className="rounded-full" aria-label="Notifikasi">
                <Bell />
              </Button>
              <span className="relative size-9 overflow-hidden rounded-full ring-2 ring-accent">
                <Image src={currentUser.avatar} alt="" fill sizes="36px" className="object-cover" />
              </span>
            </div>
          </header>

          {/* Mobile nav */}
          <div className="flex gap-1 overflow-x-auto border-b border-border/60 px-3 py-2 lg:hidden">
            {items.map((it) => {
              const active = pathname === it.href
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium",
                    active ? "bg-foreground text-background" : "bg-card text-muted-foreground",
                  )}
                >
                  {it.label}
                </Link>
              )
            })}
          </div>

          <main className="flex-1 px-4 py-8 md:px-8">{children}</main>
        </div>
      </div>
    </div>
  )
}
