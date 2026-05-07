"use client"

import Image from "next/image"
import { useState } from "react"
import { Search, Trash2, Mail } from "lucide-react"
import { users as initial, type AppUser } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { toast } from "sonner"

export function AdminUsers() {
  const [list, setList] = useState<AppUser[]>(initial)
  const [q, setQ] = useState("")
  const [confirmDel, setConfirmDel] = useState<AppUser | null>(null)

  const filtered = list.filter(
    (u) =>
      !q ||
      u.name.toLowerCase().includes(q.toLowerCase()) ||
      u.email.toLowerCase().includes(q.toLowerCase()),
  )

  const onDelete = () => {
    if (!confirmDel) return
    setList((l) => l.filter((u) => u.id !== confirmDel.id))
    toast.success(`Pengguna ${confirmDel.name} dihapus.`)
    setConfirmDel(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Manajemen pengguna</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Pengguna</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Daftar pengguna terdaftar di platform Cinta Lokal.
          </p>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari nama atau email…"
            className="h-10 w-72 rounded-full pl-9"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-accent/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Pengguna</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Bergabung</th>
                <th className="px-5 py-3">Peran</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filtered.map((u) => (
                <tr key={u.id} className="transition-colors hover:bg-accent/20">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="relative size-10 shrink-0 overflow-hidden rounded-full">
                        <Image src={u.avatar} alt="" fill sizes="40px" className="object-cover" />
                      </span>
                      <p className="font-medium">{u.name}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{u.email}</td>
                  <td className="px-5 py-3 text-muted-foreground">{u.joined}</td>
                  <td className="px-5 py-3">
                    <Badge
                      className={
                        u.role === "admin"
                          ? "rounded-full border-0 bg-foreground text-background"
                          : "rounded-full border-0 bg-accent text-foreground"
                      }
                    >
                      {u.role === "admin" ? "Admin" : "Pengguna"}
                    </Badge>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Email ${u.name}`}
                        onClick={() => toast.success(`Email dikirim ke ${u.email}`)}
                      >
                        <Mail className="size-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setConfirmDel(u)}
                        aria-label={`Hapus ${u.name}`}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-10 text-center text-sm text-muted-foreground">
            Tidak ada pengguna yang cocok.
          </div>
        )}
      </div>

      <Dialog open={!!confirmDel} onOpenChange={(v) => !v && setConfirmDel(null)}>
        <DialogContent className="rounded-3xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Hapus pengguna?</DialogTitle>
            <DialogDescription>
              {confirmDel?.name} akan dihapus dari sistem. Tindakan ini permanen.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setConfirmDel(null)} className="rounded-full">
              Batal
            </Button>
            <Button onClick={onDelete} variant="destructive" className="rounded-full">
              <Trash2 className="size-4" />
              Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
