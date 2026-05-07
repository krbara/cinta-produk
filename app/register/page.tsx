import { AuthShell } from "@/components/auth/auth-shell"
import { RegisterForm } from "@/components/auth/register-form"

export const metadata = {
  title: "Daftar — Cinta Produk Dalam Negeri",
}

export default function RegisterPage() {
  return (
    <AuthShell
      asideTitle="Mulai cerita cintamu untuk produk Indonesia."
      asideBody="Bergabunglah dengan ribuan pengguna yang menjadikan satu pilihan kecil sebagai gerakan besar."
    >
      <RegisterForm />
    </AuthShell>
  )
}
