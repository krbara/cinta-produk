const stats = [
  { value: "12.480+", label: "anggota komunitas aktif" },
  { value: "320", label: "perajin & UMKM mitra" },
  { value: "27", label: "provinsi terwakili" },
  { value: "4.9", label: "rata-rata rating produk" },
]

export function ImpactStats() {
  return (
    <section className="mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-border/60 bg-background/80 p-6 shadow-soft backdrop-blur md:p-8">
        <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-l-2 border-primary/40 pl-4">
              <dt className="text-3xl font-semibold tracking-tight md:text-4xl">
                {s.value}
              </dt>
              <dd className="mt-1 text-xs text-muted-foreground md:text-sm">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
