import Image from "next/image"
import Link from "next/link"
import { Logo } from "@/components/site/logo"
import { ArrowLeft } from "lucide-react"

export function AuthShell({
  children,
  asideTitle,
  asideBody,
}: {
  children: React.ReactNode
  asideTitle: string
  asideBody: string
}) {
  return (
    <main className="relative min-h-screen bg-aurora">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-gradient-to-b from-accent/30 to-transparent"
      />
      <div className="mx-auto grid min-h-screen max-w-7xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Form column */}
        <div className="flex flex-col">
          <header className="flex items-center justify-between">
            <Logo />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Kembali ke beranda
            </Link>
          </header>
          <div className="flex flex-1 items-center">
            <div className="w-full max-w-md mx-auto py-8 anim-rise">{children}</div>
          </div>
        </div>

        {/* Visual column */}
        <aside className="relative hidden overflow-hidden rounded-[2rem] lg:block">
          <Image
            src="https://i.pinimg.com/736x/a5/84/5b/a5845b454ecbf056486508dd601ec51b.jpg"
            alt=""
            fill
            sizes="50vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-10 text-background">
            <span className="inline-flex items-center gap-2 rounded-full bg-background/15 px-3 py-1 text-xs font-medium backdrop-blur">
              Cinta Lokal
            </span>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight md:text-4xl">
              {asideTitle}
            </h2>
            <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-background/85">
              {asideBody}
            </p>
          </div>
        </aside>
      </div>
    </main>
  )
}
