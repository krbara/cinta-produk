import { notFound } from "next/navigation"
import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { ProductDetail } from "@/components/products/product-detail"
import { getProductBySlug, getCommentsForProduct, products } from "@/lib/mock-data"

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return { title: "Produk tidak ditemukan" }
  return {
    title: `${product.name} — ${product.brand} | Cinta Lokal`,
    description: product.shortDescription,
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()
  const productComments = getCommentsForProduct(product.id)
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3)

  return (
    <main className="min-h-screen">
      <Navbar />
      <ProductDetail product={product} comments={productComments} related={related} />
      <Footer />
    </main>
  )
}
