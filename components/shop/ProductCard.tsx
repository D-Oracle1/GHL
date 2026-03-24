'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Heart, Star } from 'lucide-react'
import { useState } from 'react'
import { Product } from '@/data/products'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart()
  const [wishlisted, setWishlisted] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/product/${product.id}`}>
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-secondary/60"
        >
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-secondary/40">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {product.badge && (
                <span className="bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                  {product.badge}
                </span>
              )}
              {product.originalPrice && (
                <span className="bg-gold text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                  Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              )}
            </div>

            {/* Wishlist */}
            <motion.button
              onClick={(e) => {
                e.preventDefault()
                setWishlisted(!wishlisted)
              }}
              whileTap={{ scale: 0.85 }}
              className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Add to wishlist"
            >
              <Heart
                className={`w-4 h-4 transition-colors ${wishlisted ? 'fill-red-500 text-red-500' : 'text-dark/50'}`}
              />
            </motion.button>

            {/* Quick Add */}
            <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-2.5 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-colors ${
                  added ? 'bg-green-500 text-white' : 'bg-white text-accent hover:bg-accent hover:text-white'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                {added ? 'Added!' : product.isSubscription ? 'Subscribe' : 'Add to Cart'}
              </motion.button>
            </div>
          </div>

          {/* Details */}
          <div className="p-4">
            <p className="text-xs text-accent/80 font-medium mb-1 uppercase tracking-wide">
              {product.categoryLabel}
            </p>
            <h3 className="font-medium text-dark leading-snug mb-2 line-clamp-2 group-hover:text-accent transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-dark/20'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-dark/50">({product.reviewCount})</span>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bold text-dark text-base">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-sm text-dark/40 line-through">{formatPrice(product.originalPrice)}</span>
                )}
                {product.isSubscription && (
                  <span className="text-xs text-dark/50">/month</span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
