import { AuthShell } from "@/components/auth/auth-shell"
import { LoginForm } from "@/components/auth/login-form"

export const metadata = {
  title: "Masuk — Cinta Produk Dalam Negeri",
}

export default function LoginPage() {
  return (
    <AuthShell
      asideTitle="Selamat datang kembali."
      asideBody="Lanjutkan jejak cintamu untuk produk Indonesia. Lihat tantangan baru dan dukungan yang menunggu."
    >
      <LoginForm />
    </AuthShell>
  )
}
