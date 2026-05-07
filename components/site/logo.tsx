import Link from "next/link"
import { cn } from "@/lib/utils"

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 font-semibold tracking-tight",
        className,
      )}
      aria-label="Cinta Produk Dalam Negeri"
    >
      <span
        aria-hidden
        className="relative inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-purple transition-transform group-hover:-rotate-6"
      >
        <span className="absolute inset-1 rounded-lg bg-background/85" />
        <span className="relative h-2 w-2 rounded-full bg-primary shadow-[0_0_0_4px_oklch(0.93_0.06_295)]" />
      </span>
      <span className="text-[15px] leading-tight">
        <span className="block">Cinta Lokal</span>
        <span className="block text-[11px] font-medium text-muted-foreground">Bangga Indonesia</span>
      </span>
    </Link>
  )
}
