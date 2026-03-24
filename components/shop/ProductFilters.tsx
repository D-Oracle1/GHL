'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type Category = 'all' | 'beauty' | 'wellness' | 'feminine' | 'longevity'

interface ProductFiltersProps {
  activeCategory: Category
  onCategoryChange: (cat: Category) => void
}

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'beauty', label: 'Beauty & Skincare' },
  { value: 'wellness', label: 'Supplements & Wellness' },
  { value: 'feminine', label: 'Feminine Care' },
  { value: 'longevity', label: 'Longevity Box' },
]

export default function ProductFilters({ activeCategory, onCategoryChange }: ProductFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map((cat) => (
        <motion.button
          key={cat.value}
          onClick={() => onCategoryChange(cat.value)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={cn(
            'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border',
            activeCategory === cat.value
              ? 'bg-accent text-white border-accent shadow-md'
              : 'bg-white text-dark/70 border-secondary hover:border-accent hover:text-accent'
          )}
        >
          {cat.label}
          {activeCategory === cat.value && (
            <motion.span
              layoutId="activeFilter"
              className="absolute inset-0 rounded-full bg-accent -z-10"
            />
          )}
        </motion.button>
      ))}
    </div>
  )
}
