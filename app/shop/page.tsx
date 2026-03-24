'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { SlidersHorizontal } from 'lucide-react'
import ProductCard from '@/components/shop/ProductCard'
import ProductFilters from '@/components/shop/ProductFilters'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { products } from '@/data/products'
import type { Product } from '@/data/products'

type Category = 'all' | 'beauty' | 'wellness' | 'feminine' | 'longevity'

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return products
    return products.filter((p: Product) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <div className="pt-28 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-10">
          <span className="text-accent font-medium text-sm uppercase tracking-widest">Our Collection</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-dark mt-2 mb-4">
            Shop All Products
          </h1>
          <p className="text-dark/60 max-w-xl mx-auto">
            Discover our complete range of premium wellness products crafted exclusively for women.
          </p>
        </AnimatedSection>

        {/* Filter Bar */}
        <AnimatedSection className="mb-10" delay={0.1}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-dark/60 text-sm">
              <SlidersHorizontal className="w-4 h-4" />
              <span>{filtered.length} product{filtered.length !== 1 ? 's' : ''}</span>
            </div>
          </div>
          <ProductFilters activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        </AnimatedSection>

        {/* Product Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-dark/50 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}
