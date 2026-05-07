"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Eye, EyeOff, Mail, Lock, User, Loader2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

interface User {
  name: string
  email: string
  password: string
}

const DEFAULT_USERS: User[] = [
  { name: "Rara", email: "rara@example.com", password: "cintalokal" },
  { name: "Aisyah", email: "aisyah@example.com", password: "password" },
]

export function RegisterForm() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>(() => {
    if (typeof window === 'undefined') return DEFAULT_USERS
    const stored = localStorage.getItem('users')
    if (!stored) {
      localStorage.setItem('users', JSON.stringify(DEFAULT_USERS))
      return DEFAULT_USERS
    }
    return JSON.parse(stored)
  })
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [photo, setPhoto] = useState<File | null>(null)
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({})

  const strength = useMemo(() => {
    let s = 0
    if (password.length >= 8) s++
    if (/[A-Z]/.test(password)) s++
    if (/[0-9]/.test(password)) s++
    if (/[^A-Za-z0-9]/.test(password)) s++
    return s
  }, [password])

  const strengthLabel = ["Sangat lemah", "Lemah", "Sedang", "Kuat", "Sangat kuat"][strength]

  const validate = () => {
    const e: typeof errors = {}
    if (!name.trim()) e.name = "Nama lengkap wajib diisi."
    if (!email) e.email = "Email wajib diisi."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Format email tidak valid."
    else if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) e.email = "Email sudah terdaftar. Coba masuk."
    if (!password) e.password = "Password wajib diisi."
    else if (password.length < 8) e.password = "Minimal 8 karakter."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    setError(null)
    if (!validate()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    const newUser = { name: name.trim(), email: email.toLowerCase(), password }
    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    localStorage.setItem('users', JSON.stringify(updatedUsers))
    toast.success("Akun berhasil dibuat. Selamat datang!")
    setLoading(false)
    router.push("/dashboard")
  }

  return (
    <div className="rounded-3xl border border-border/60 bg-card/85 p-7 shadow-soft backdrop-blur md:p-8">
      <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
        Buat akun baru
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Sudah punya akun?{" "}
        <Link href="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
          Masuk di sini
        </Link>
      </p>

      <form className="mt-7 space-y-4" onSubmit={onSubmit} noValidate>
        {error && (
          <Alert variant="destructive" className="rounded-2xl">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="name">Nama lengkap</Label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mis. Rara Pertiwi"
              className={cn(
                "h-11 rounded-xl pl-9",
                errors.name && "border-destructive focus-visible:ring-destructive/40",
              )}
              aria-invalid={!!errors.name}
            />
          </div>
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="kamu@email.com"
              className={cn(
                "h-11 rounded-xl pl-9",
                errors.email && "border-destructive focus-visible:ring-destructive/40",
              )}
              aria-invalid={!!errors.email}
            />
          </div>
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="password"
              type={showPwd ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 8 karakter"
              className={cn(
                "h-11 rounded-xl px-9",
                errors.password && "border-destructive focus-visible:ring-destructive/40",
              )}
              aria-invalid={!!errors.password}
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label={showPwd ? "Sembunyikan password" : "Tampilkan password"}
            >
              {showPwd ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {password && (
            <div className="space-y-1.5 pt-1">
              <div className="flex h-1.5 gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      "flex-1 rounded-full transition-colors",
                      i < strength ? "bg-primary" : "bg-muted",
                    )}
                  />
                ))}
              </div>
              <p className="text-[11px] text-muted-foreground">Kekuatan password: {strengthLabel}</p>
            </div>
          )}
          {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="photo">Foto Profil (Opsional)</Label>
          <Input
            id="photo"
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files?.[0] || null)}
            className="h-11 rounded-xl"
          />
        </div>

        <ul className="grid grid-cols-2 gap-2 pt-2 text-xs text-muted-foreground">
          <li className={cn("inline-flex items-center gap-1.5", password.length >= 8 && "text-foreground")}>
            <Check className="size-3.5" /> Min. 8 karakter
          </li>
          <li className={cn("inline-flex items-center gap-1.5", /[A-Z]/.test(password) && "text-foreground")}>
            <Check className="size-3.5" /> Huruf kapital
          </li>
          <li className={cn("inline-flex items-center gap-1.5", /[0-9]/.test(password) && "text-foreground")}>
            <Check className="size-3.5" /> Angka
          </li>
          <li className={cn("inline-flex items-center gap-1.5", /[^A-Za-z0-9]/.test(password) && "text-foreground")}>
            <Check className="size-3.5" /> Karakter spesial
          </li>
        </ul>

        <Button
          type="submit"
          disabled={loading}
          className="h-11 w-full rounded-xl bg-foreground text-background shadow-purple transition-transform hover:bg-foreground/90 active:scale-[0.99]"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Memproses…
            </>
          ) : (
            "Create Account"
          )}
        </Button>

        <p className="pt-1 text-center text-[11px] text-muted-foreground">
          Dengan mendaftar, kamu menyetujui syarat dan kebijakan privasi kami.
        </p>
      </form>
    </div>
  )
}
