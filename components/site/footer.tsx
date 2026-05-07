import Link from "next/link"
import { Logo } from "./logo"

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <Logo />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Platform edukasi sipil untuk mendorong generasi muda Indonesia
              bangga dan aktif menggunakan produk dalam negeri.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Jelajahi</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link className="hover:text-foreground" href="/products">Katalog Produk</Link></li>
              <li><Link className="hover:text-foreground" href="/challenges">Tantangan</Link></li>
              <li><Link className="hover:text-foreground" href="/dashboard">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Komunitas</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link className="hover:text-foreground" href="/admin">Panel Admin</Link></li>
              <li><Link className="hover:text-foreground" href="/login">Masuk</Link></li>
              <li><Link className="hover:text-foreground" href="/register">Daftar</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Cinta Produk Dalam Negeri. Untuk Indonesia.</p>
          <p>Dibuat dengan rasa bangga dan cinta untuk negeri.</p>
        </div>
      </div>
    </footer>
  )
}
