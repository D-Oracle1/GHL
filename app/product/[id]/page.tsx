import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import ProductGallery from '@/components/product/ProductGallery'
import ProductInfo from '@/components/product/ProductInfo'
import Reviews from '@/components/product/Reviews'
import ProductCard from '@/components/shop/ProductCard'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { getProductById, getRelatedProducts, products } from '@/data/products'

interface PageProps {
  params: { id: string }
}

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = getProductById(params.id)
  if (!product) return { title: 'Product Not Found' }
  return {
    title: product.name,
    description: product.description.substring(0, 160),
  }
}

export default function ProductPage({ params }: PageProps) {
  const product = getProductById(params.id)
  if (!product) notFound()

  const related = getRelatedProducts(product, 4)

  return (
    <div className="pt-24 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <AnimatedSection variant="slideRight">
            <ProductGallery images={product.images} name={product.name} />
          </AnimatedSection>
          <AnimatedSection variant="slideLeft" delay={0.1}>
            <ProductInfo product={product} />
          </AnimatedSection>
        </div>

        {/* Reviews */}
        <Reviews
          rating={product.rating}
          reviewCount={product.reviewCount}
          productName={product.name}
        />

        {/* Related Products */}
        {related.length > 0 && (
          <AnimatedSection className="mt-16">
            <h2 className="font-heading text-2xl font-bold text-dark mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </AnimatedSection>
        )}
      </div>
    </div>
  )
}
