"use client"

import Link from "next/link"
import { useState } from "react"
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

interface User {
  name: string
  email: string
  password: string
}

export function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPwd, setShowPwd] = useState(false)
  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [emailErr, setEmailErr] = useState<string | null>(null)
  const [pwdErr, setPwdErr] = useState<string | null>(null)

  const validate = () => {
    let ok = true
    setEmailErr(null)
    setPwdErr(null)
    if (!email) {
      setEmailErr("Email wajib diisi.")
      ok = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailErr("Format email tidak valid.")
      ok = false
    }
    if (!password) {
      setPwdErr("Password wajib diisi.")
      ok = false
    }
    return ok
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!validate()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find((u: User) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (!user) {
      setLoading(false)
      setError("Email atau password salah. Periksa kembali atau daftar akun baru.")
      return
    }
    toast.success("Berhasil masuk. Selamat datang kembali!")
    setLoading(false)
    router.push("/dashboard")
  }

  return (
    <div className="rounded-3xl border border-border/60 bg-card/85 p-7 shadow-soft backdrop-blur md:p-8">
      <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
        Masuk ke akunmu
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Belum punya akun?{" "}
        <Link href="/register" className="font-medium text-foreground underline-offset-4 hover:underline">
          Daftar gratis
        </Link>
      </p>

      <form className="mt-7 space-y-4" onSubmit={onSubmit} noValidate>
        {error && (
          <Alert variant="destructive" className="rounded-2xl">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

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
                emailErr && "border-destructive focus-visible:ring-destructive/40",
              )}
              aria-invalid={!!emailErr}
            />
          </div>
          {emailErr && <p className="text-xs text-destructive">{emailErr}</p>}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground">
              Lupa password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="password"
              type={showPwd ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={cn(
                "h-11 rounded-xl px-9",
                pwdErr && "border-destructive focus-visible:ring-destructive/40",
              )}
              aria-invalid={!!pwdErr}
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
          {pwdErr && <p className="text-xs text-destructive">{pwdErr}</p>}
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <Checkbox
              checked={remember}
              onCheckedChange={(v) => setRemember(!!v)}
              className="size-4 rounded-md"
            />
            Ingat saya
          </label>
          <p className="text-[11px] text-muted-foreground">
            Demo: <code className="rounded bg-muted px-1.5 py-0.5">rara@example.com</code> / <code className="rounded bg-muted px-1.5 py-0.5">cintalokal</code>
          </p>
        </div>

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
            "Masuk"
          )}
        </Button>
      </form>
    </div>
  )
}
