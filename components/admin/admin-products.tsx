"use client"

import Image from "next/image"
import { useState } from "react"
import { Plus, Pencil, Trash2, Search, ImageIcon } from "lucide-react"
import { products as initial, type Product } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

type FormState = {
  id?: string
  name: string
  brand: string
  region: string
  category: Product["category"]
  price: string
  shortDescription: string
}

const empty: FormState = {
  name: "",
  brand: "",
  region: "",
  category: "Kriya",
  price: "",
  shortDescription: "",
}

export function AdminProducts() {
  const [list, setList] = useState<Product[]>(initial)
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<FormState>(empty)
  const [confirmDel, setConfirmDel] = useState<Product | null>(null)

  const filtered = list.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.brand.toLowerCase().includes(q.toLowerCase()),
  )

  const onSave = () => {
    if (!form.name || !form.brand || !form.price) {
      toast.error("Lengkapi nama, brand, dan harga.")
      return
    }
    if (form.id) {
      setList((l) =>
        l.map((p) =>
          p.id === form.id
            ? {
                ...p,
                name: form.name,
                brand: form.brand,
                region: form.region,
                category: form.category,
                price: form.price,
                shortDescription: form.shortDescription,
              }
            : p,
        ),
      )
      toast.success("Produk diperbarui.")
    } else {
      const newP: Product = {
        id: `p-new-${Date.now()}`,
        slug: form.name.toLowerCase().replace(/\s+/g, "-"),
        name: form.name,
        brand: form.brand,
        region: form.region,
        category: form.category,
        price: form.price,
        rating: 0,
        reviews: 0,
        likes: 0,
        shortDescription: form.shortDescription,
        story: "",
        image: "/new-product-photo-soft-purple-light-minimal.jpg",
      }
      setList((l) => [newP, ...l])
      toast.success("Produk ditambahkan.")
    }
    setOpen(false)
    setForm(empty)
  }

  const onEdit = (p: Product) => {
    setForm({
      id: p.id,
      name: p.name,
      brand: p.brand,
      region: p.region,
      category: p.category,
      price: p.price,
      shortDescription: p.shortDescription,
    })
    setOpen(true)
  }

  const onDelete = () => {
    if (!confirmDel) return
    setList((l) => l.filter((p) => p.id !== confirmDel.id))
    toast.success(`"${confirmDel.name}" dihapus.`)
    setConfirmDel(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Manajemen produk</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Produk</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Tambahkan, perbarui, atau hapus produk yang ditampilkan di katalog.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari produk…"
              className="h-10 w-64 rounded-full pl-9"
            />
          </div>
          <Button
            onClick={() => {
              setForm(empty)
              setOpen(true)
            }}
            className="rounded-full bg-foreground text-background hover:bg-foreground/90"
          >
            <Plus className="size-4" />
            Tambah produk
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-accent/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Produk</th>
                <th className="px-5 py-3">Kategori</th>
                <th className="px-5 py-3">Daerah</th>
                <th className="px-5 py-3">Harga</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filtered.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-accent/20">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-accent">
                        <Image src={p.image || "/placeholder.svg"} alt="" fill sizes="48px" className="object-cover" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-medium">{p.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <Badge variant="secondary" className="rounded-full bg-accent/70 text-foreground">
                      {p.category}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{p.region}</td>
                  <td className="px-5 py-3 font-medium">{p.price}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Button size="icon" variant="ghost" onClick={() => onEdit(p)} aria-label={`Edit ${p.name}`}>
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setConfirmDel(p)}
                        aria-label={`Hapus ${p.name}`}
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
            Tidak ada produk yang cocok dengan pencarian.
          </div>
        )}
      </div>

      {/* Add/Edit dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="rounded-3xl sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{form.id ? "Edit produk" : "Tambah produk"}</DialogTitle>
            <DialogDescription>
              Isi detail produk untuk ditampilkan di katalog publik.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border/70 bg-background/60 p-6 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent/30">
              <ImageIcon className="size-4" />
              Unggah gambar (placeholder)
              <input type="file" className="hidden" />
            </label>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="p-name">Nama produk</Label>
                <Input
                  id="p-name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="mt-1.5 h-10 rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="p-brand">Brand / Perajin</Label>
                <Input
                  id="p-brand"
                  value={form.brand}
                  onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
                  className="mt-1.5 h-10 rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="p-region">Daerah</Label>
                <Input
                  id="p-region"
                  value={form.region}
                  onChange={(e) => setForm((f) => ({ ...f, region: e.target.value }))}
                  className="mt-1.5 h-10 rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="p-cat">Kategori</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => setForm((f) => ({ ...f, category: v as Product["category"] }))}
                >
                  <SelectTrigger className="mt-1.5 h-10 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(["Fashion", "Kuliner", "Kriya", "Kecantikan", "Teknologi"] as const).map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="p-price">Harga</Label>
                <Input
                  id="p-price"
                  value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  placeholder="Rp 250.000"
                  className="mt-1.5 h-10 rounded-xl"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="p-desc">Deskripsi singkat</Label>
                <Textarea
                  id="p-desc"
                  value={form.shortDescription}
                  onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))}
                  className="mt-1.5 min-h-[80px] rounded-2xl"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)} className="rounded-full">
              Batal
            </Button>
            <Button onClick={onSave} className="rounded-full bg-foreground text-background hover:bg-foreground/90">
              {form.id ? "Simpan perubahan" : "Tambah"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <Dialog open={!!confirmDel} onOpenChange={(v) => !v && setConfirmDel(null)}>
        <DialogContent className="rounded-3xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Hapus produk?</DialogTitle>
            <DialogDescription>
              Tindakan ini tidak bisa dibatalkan. &ldquo;{confirmDel?.name}&rdquo; akan dihapus dari katalog.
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
