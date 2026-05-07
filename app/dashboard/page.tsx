import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { UserDashboard } from "@/components/dashboard/user-dashboard"

export const metadata = {
  title: "Dashboard — Cinta Lokal",
}

export default function DashboardPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <UserDashboard />
      <Footer />
    </main>
  )
}
