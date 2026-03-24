'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import ProductCard from '@/components/shop/ProductCard'
import { getFeaturedProducts } from '@/data/products'

export default function FeaturedProducts() {
  const featured = getFeaturedProducts()

  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
          <div>
            <span className="text-accent font-medium text-sm uppercase tracking-widest">Top Picks</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-dark mt-2">
              Our Best Sellers
            </h2>
            <p className="text-dark/60 mt-2 max-w-md">
              Loved by thousands of women across Nigeria. Products that genuinely deliver results.
            </p>
          </div>
          <Link
            href="/shop"
            className="flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all duration-200 whitespace-nowrap"
          >
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
