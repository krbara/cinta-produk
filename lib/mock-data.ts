export type Product = {
  id: string
  slug: string
  name: string
  brand: string
  region: string
  category: "Fashion" | "Kuliner" | "Kriya" | "Kecantikan" | "Teknologi"
  price: string
  rating: number
  reviews: number
  likes: number
  shortDescription: string
  story: string
  image: string
  badge?: string
}

export type Comment = {
  id: string
  productId: string
  user: string
  avatar: string
  body: string
  createdAt: string
  status: "approved" | "pending"
}

export type Challenge = {
  id: string
  slug: string
  title: string
  description: string
  durationDays: number
  participants: number
  reward: string
  cover: string
  status?: "active" | "ended"
}

export type Submission = {
  id: string
  challengeId: string
  user: string
  avatar: string
  proof: string
  note: string
  submittedAt: string
  status: "pending" | "approved" | "rejected"
}

export type AppUser = {
  id: string
  name: string
  email: string
  joined: string
  avatar: string
  role: "user" | "admin"
}

export const products: Product[] = [
  {
    id: "p1",
    slug: "tenun-sumba-indigo",
    name: "Tenun Sumba Indigo",
    brand: "Rumah Tenun Waingapu",
    region: "Sumba, NTT",
    category: "Kriya",
    price: "Rp 1.250.000",
    rating: 4.9,
    reviews: 128,
    likes: 842,
    shortDescription:
      "Kain tenun ikat handmade dengan pewarna alam indigo, dirajut oleh perajin perempuan Sumba.",
    story:
      "Setiap helai membutuhkan 21 hari pembuatan. Dipintal dengan pewarna nila alami, motifnya menceritakan kosmologi Marapu — warisan leluhur Sumba.",
    image: "/images/products/tenun-sumba.jpg",
    badge: "Bestseller",
  },
  {
    id: "p2",
    slug: "kopi-gayo-honey",
    name: "Kopi Gayo Honey Process",
    brand: "Sentra Tani Aceh",
    region: "Takengon, Aceh",
    category: "Kuliner",
    price: "Rp 145.000",
    rating: 4.8,
    reviews: 312,
    likes: 1204,
    shortDescription:
      "Single origin Arabica dari dataran tinggi Gayo, honey processed untuk rasa karamel & jeruk.",
    story:
      "Petani kecil di Aceh Tengah memetik ceri matang sempurna lalu memprosesnya secara honey untuk menonjolkan manisnya.",
    image: "/images/products/kopi-gayo.jpg",
    badge: "Pilihan Editor",
  },
  {
    id: "p3",
    slug: "batik-tulis-pekalongan",
    name: "Batik Tulis Pekalongan",
    brand: "Sanggar Larasati",
    region: "Pekalongan, Jateng",
    category: "Fashion",
    price: "Rp 875.000",
    rating: 4.7,
    reviews: 96,
    likes: 503,
    shortDescription:
      "Batik tulis tangan motif Jlamprang dengan detail canting halus dan pewarna ramah lingkungan.",
    story:
      "Dikerjakan selama 14 hari oleh dua perajin senior. Motif Jlamprang melambangkan harmoni dan kemakmuran.",
    image: "/images/products/batik-pekalongan.jpg",
  },
  {
    id: "p4",
    slug: "sambal-roa-manado",
    name: "Sambal Roa Manado",
    brand: "Dapur Manguni",
    region: "Manado, Sulut",
    category: "Kuliner",
    price: "Rp 65.000",
    rating: 4.8,
    reviews: 421,
    likes: 988,
    shortDescription:
      "Sambal khas Manado dari ikan roa asap, pedas gurih dengan aroma smokey yang khas.",
    story:
      "Diolah dari ikan roa segar yang diasap dengan kayu kelapa, lalu dipadukan dengan cabai rawit dan rempah pilihan secara tradisional.",
    image: "/images/products/sambal-roa.jpg",
    badge: "Best Pedas",
  },
  {
    id: "p5",
    slug: "sepatu-kulit-cibaduyut",
    name: "Sepatu Kulit Cibaduyut",
    brand: "Cibaduyut Heritage",
    region: "Bandung, Jabar",
    category: "Fashion",
    price: "Rp 1.290.000",
    rating: 4.5,
    reviews: 174,
    likes: 612,
    shortDescription:
      "Sepatu kulit asli buatan tangan perajin Cibaduyut, jahitan rapi dengan finishing premium.",
    story:
      "Diproduksi di sentra sepatu legendaris Cibaduyut, setiap pasang membutuhkan 3 hari pengerjaan dan lulus 12 tahap quality control.",
    image: "/images/products/sepatu-cibaduyut.jpg",
  },
  {
    id: "p6",
    slug: "keramik-kasongan",
    name: "Keramik Kasongan Lembayung",
    brand: "Tembi Studio",
    region: "Bantul, Yogyakarta",
    category: "Kriya",
    price: "Rp 320.000",
    rating: 4.7,
    reviews: 188,
    likes: 657,
    shortDescription:
      "Vas keramik gerabah dengan glasir lavender, dipijat tangan oleh perajin Kasongan.",
    story:
      "Setiap vas unik karena dibentuk manual. Glasir lembayung diracik khusus untuk koleksi ini.",
    image: "/images/products/keramik-kasongan.jpg",
  },
  {
    id: "p7",
    slug: "madu-hutan-sumbawa",
    name: "Madu Hutan Sumbawa",
    brand: "Koperasi Madu Lestari",
    region: "Sumbawa, NTB",
    category: "Kuliner",
    price: "Rp 165.000",
    rating: 4.8,
    reviews: 256,
    likes: 720,
    shortDescription:
      "Madu liar dari lebah Apis dorsata, dipanen lestari oleh kelompok adat Sumbawa.",
    story:
      "Panen madu dilakukan dengan ritual adat dan teknik berkelanjutan untuk menjaga ekosistem hutan.",
    image: "/images/products/madu-sumbawa.jpg",
  },
  {
    id: "p8",
    slug: "tas-rotan-tanah-baru",
    name: "Tas Rotan Tanah Baru",
    brand: "Anyam Nusantara",
    region: "Gianyar, Bali",
    category: "Fashion",
    price: "Rp 540.000",
    rating: 4.6,
    reviews: 142,
    likes: 591,
    shortDescription:
      "Tas anyaman rotan ringan dengan strap kulit nabati, cocok untuk gaya urban natural.",
    story:
      "Dianyam selama 3 hari oleh perajin perempuan, menggunakan rotan budidaya bersertifikat.",
    image: "/images/products/tas-rotan.jpg",
  },
]

export const featuredProductIds = ["p1", "p2", "p5", "p6"]

export const comments: Comment[] = [
  {
    id: "c1",
    productId: "p1",
    user: "Aisyah R.",
    avatar: "/placeholder.svg?height=200&width=200",
    body: "Kualitas tenunannya luar biasa. Bangga punya warisan budaya seindah ini.",
    createdAt: "2 hari lalu",
    status: "approved",
  },
  {
    id: "c2",
    productId: "p1",
    user: "Bayu P.",
    avatar: "/placeholder.svg?height=200&width=200",
    body: "Warna indigo-nya mendalam, saya beli untuk hadiah pernikahan kakak.",
    createdAt: "5 hari lalu",
    status: "approved",
  },
  {
    id: "c3",
    productId: "p2",
    user: "Citra M.",
    avatar: "/placeholder.svg?height=200&width=200",
    body: "Honey process-nya manis, body penuh, after taste jeruk khas Gayo. Recommended!",
    createdAt: "1 hari lalu",
    status: "approved",
  },
  {
    id: "c4",
    productId: "p2",
    user: "Dian S.",
    avatar: "/placeholder.svg?height=200&width=200",
    body: "Terima kasih sudah mendukung petani lokal Aceh. Kualitas bersaing dengan brand global.",
    createdAt: "3 hari lalu",
    status: "pending",
  },
  {
    id: "c5",
    productId: "p5",
    user: "Eka W.",
    avatar: "/placeholder.svg?height=200&width=200",
    body: "Sepatu kulitnya enak dipakai harian, jahitan rapi banget. Bangga produk Cibaduyut.",
    createdAt: "1 minggu lalu",
    status: "approved",
  },
]

export const challenges: Challenge[] = [
  {
    id: "ch1",
    slug: "produk-lokal-3-hari",
    title: "Gunakan Produk Lokal Selama 3 Hari",
    description:
      "Tantangan singkat untuk mengganti satu kebiasaan harian dengan produk Indonesia. Cocok untuk pemula.",
    durationDays: 3,
    participants: 1284,
    reward: "Badge Cinta Lokal + diskon 15%",
    cover: "/images/challenges/30-hari-lokal.jpg",
    status: "active",
  },
  {
    id: "ch2",
    slug: "review-kopi-nusantara",
    title: "Review Kopi Nusantara Seminggu",
    description:
      "Setiap hari coba kopi dari daerah berbeda — Aceh, Toraja, Bali — dan bagikan kesanmu.",
    durationDays: 7,
    participants: 892,
    reward: "Voucher Rp 100.000 untuk kuliner lokal",
    cover: "/images/challenges/review-kopi.jpg",
    status: "active",
  },
  {
    id: "ch3",
    slug: "ootd-batik-30-hari",
    title: "30 Hari OOTD Batik Modern",
    description:
      "Tantangan panjang: dokumentasikan outfit harian menggunakan minimal satu item batik atau tenun.",
    durationDays: 30,
    participants: 412,
    reward: "Spotlight di komunitas + paket fashion lokal",
    cover: "/images/challenges/ootd-batik.jpg",
    status: "active",
  },
]

export const submissions: Submission[] = [
  {
    id: "s1",
    challengeId: "ch1",
    user: "Aisyah R.",
    avatar: "/placeholder.svg?height=200&width=200",
    proof: "/placeholder.svg?height=600&width=600",
    note: "Hari ke-1: ganti kopi sachet dengan kopi Gayo. Lebih nikmat!",
    submittedAt: "Hari ini",
    status: "pending",
  },
  {
    id: "s2",
    challengeId: "ch1",
    user: "Bayu P.",
    avatar: "/placeholder.svg?height=200&width=200",
    proof: "/placeholder.svg?height=600&width=600",
    note: "Pakai sambal roa Manado di sarapan, mantap!",
    submittedAt: "Kemarin",
    status: "approved",
  },
  {
    id: "s3",
    challengeId: "ch2",
    user: "Citra M.",
    avatar: "/placeholder.svg?height=200&width=200",
    proof: "/placeholder.svg?height=600&width=600",
    note: "Hari ke-3: kopi Toraja, body kuat dan earthy.",
    submittedAt: "2 hari lalu",
    status: "approved",
  },
  {
    id: "s4",
    challengeId: "ch3",
    user: "Dian S.",
    avatar: "/placeholder.svg?height=200&width=200",
    proof: "/placeholder.svg?height=600&width=600",
    note: "Outfit kerja hari ini: kemeja batik tulis Pekalongan.",
    submittedAt: "3 hari lalu",
    status: "rejected",
  },
]

export const users: AppUser[] = [
  {
    id: "u1",
    name: "Aisyah Ramadhani",
    email: "aisyah@example.com",
    joined: "Mar 2025",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "user",
  },
  {
    id: "u2",
    name: "Bayu Pratama",
    email: "bayu@example.com",
    joined: "Apr 2025",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "user",
  },
  {
    id: "u3",
    name: "Citra Maharani",
    email: "citra@example.com",
    joined: "Feb 2025",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "user",
  },
  {
    id: "u4",
    name: "Dian Saputra",
    email: "dian@example.com",
    joined: "Jan 2025",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "user",
  },
  {
    id: "u5",
    name: "Eka Wulandari",
    email: "eka@example.com",
    joined: "Dec 2024",
    avatar: "/placeholder.svg?height=200&width=200",
    role: "admin",
  },
]

export const currentUser: AppUser = {
  id: "u-me",
  name: "Rara Pertiwi",
  email: "rara@example.com",
  joined: "Mei 2025",
  avatar: "/placeholder.svg?height=200&width=200",
  role: "user",
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id)
}

export function getChallengeBySlug(slug: string) {
  return challenges.find((c) => c.slug === slug)
}

export function getCommentsForProduct(productId: string) {
  return comments.filter((c) => c.productId === productId && c.status === "approved")
}
