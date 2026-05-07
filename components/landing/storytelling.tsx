import Image from "next/image"
import { TiltCard } from "@/components/site/tilt-card"
import { Heart, Leaf, Sparkles } from "lucide-react"

const items = [
  {
    icon: Heart,
    title: "Cerita di balik setiap karya",
    body: "Kami menampilkan perajin sebagai protagonis: nama, daerah, dan filosofi yang dirajut dalam setiap produk.",
  },
  {
    icon: Leaf,
    title: "Berkelanjutan & adil",
    body: "Sebagian produk berasal dari koperasi dan UMKM yang menjalankan praktik ramah lingkungan dan upah layak.",
  },
  {
    icon: Sparkles,
    title: "Komunitas yang bergerak",
    body: "Lebih dari ribuan pengguna ikut tantangan harian, saling memberi dukungan dan inspirasi.",
  },
]

export function Storytelling() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Mengapa kami melakukannya
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Lebih dari belanja — ini soal mencintai apa yang lahir dari tanah sendiri.
          </h2>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            Cinta Produk Dalam Negeri lahir dari keyakinan bahwa setiap pilihan
            harian — secangkir kopi, sehelai kain, sebuah sabun — adalah suara
            kecil yang membentuk masa depan ekonomi rakyat.
          </p>

          <ul className="mt-8 space-y-5">
            {items.map((it) => (
              <li key={it.title} className="flex gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-foreground shadow-soft">
                  <it.icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold">{it.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {it.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7">
          <div className="grid grid-cols-12 gap-4">
            <TiltCard className="col-span-7" intensity={5}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-card shadow-soft">
                <Image
                  src="/images/story/pembatik.jpg"
                  alt="Pembatik Indonesia"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </TiltCard>
            <div className="col-span-5 flex flex-col gap-4">
              <TiltCard intensity={5}>
                <div className="relative aspect-square overflow-hidden rounded-3xl bg-card shadow-soft">
                  <Image
                    src="/images/story/petani-kopi.jpg"
                    alt="Petani kopi Gayo"
                    fill
                    sizes="(min-width: 768px) 24vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </TiltCard>
              <TiltCard intensity={5}>
                <div className="relative aspect-square overflow-hidden rounded-3xl bg-accent shadow-soft">
                  <Image
                    src="/images/story/penenun.jpg"
                    alt="Penenun Sumba"
                    fill
                    sizes="(min-width: 768px) 24vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </TiltCard>
            </div>
            <TiltCard className="col-span-12" intensity={4}>
              <figure className="relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-7 shadow-soft backdrop-blur md:p-9">
                <blockquote className="text-balance text-lg font-medium leading-snug md:text-2xl">
                  &ldquo;Sehelai kain ini bukan hanya pakaian — ia adalah doa
                  ibu, peta cuaca, dan ingatan pulau.&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 text-sm">
                  <span className="relative size-9 overflow-hidden rounded-full ring-2 ring-background">
                    <Image
                      src="/placeholder.svg?height=200&width=200"
                      alt=""
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </span>
                  <span>
                    <b className="block leading-tight">Ibu Rambu</b>
                    <span className="text-muted-foreground">Perajin Tenun, Sumba</span>
                  </span>
                </figcaption>
              </figure>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  )
}
