'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Check, Star, Minus, Plus, ChevronDown } from 'lucide-react'
import { Product } from '@/data/products'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/utils'

interface ProductInfoProps {
  product: Product
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [showHowTo, setShowHowTo] = useState(false)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  return (
    <div className="space-y-6">
      {/* Category & Badge */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
          {product.categoryLabel}
        </span>
        {product.badge && (
          <span className="text-sm font-medium text-white bg-gold px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}
      </div>

      {/* Name */}
      <h1 className="font-heading text-3xl sm:text-4xl font-bold text-dark leading-tight">
        {product.name}
      </h1>

      {/* Rating */}
      <div className="flex items-center gap-3">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-dark/20'}`}
            />
          ))}
        </div>
        <span className="text-sm font-semibold text-dark">{product.rating}</span>
        <span className="text-sm text-dark/50">({product.reviewCount} reviews)</span>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="font-heading text-3xl font-bold text-dark">
          {formatPrice(product.price)}
        </span>
        {product.originalPrice && (
          <span className="text-xl text-dark/40 line-through">{formatPrice(product.originalPrice)}</span>
        )}
        {product.isSubscription && <span className="text-dark/60 text-lg">/month</span>}
        {product.originalPrice && (
          <span className="bg-gold/10 text-gold text-sm font-semibold px-2 py-0.5 rounded-lg">
            Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-dark/70 leading-relaxed">{product.description}</p>

      {/* Benefits */}
      <div>
        <h3 className="font-heading font-semibold text-dark mb-3">Key Benefits</h3>
        <ul className="space-y-2">
          {product.benefits.map((benefit, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-2.5"
            >
              <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-accent" />
              </div>
              <span className="text-dark/80 text-sm">{benefit}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Quantity + Add to Cart */}
      <div className="flex flex-col sm:flex-row gap-4 pt-2">
        {/* Quantity */}
        <div className="flex items-center gap-3 bg-secondary/60 rounded-2xl px-4 py-2 w-fit">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="text-dark/70 hover:text-accent transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus className="w-4 h-4" />
          </motion.button>
          <span className="w-8 text-center font-semibold text-dark">{quantity}</span>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setQuantity(quantity + 1)}
            className="text-dark/70 hover:text-accent transition-colors"
            aria-label="Increase quantity"
          >
            <Plus className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Add to Cart */}
        <motion.button
          onClick={handleAddToCart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold text-lg transition-all ${
            added
              ? 'bg-green-500 text-white'
              : 'bg-accent text-white hover:bg-accent/90 shadow-lg hover:shadow-xl'
          }`}
        >
          {added ? (
            <>
              <Check className="w-5 h-5" />
              Added to Cart!
            </>
          ) : (
            <>
              <ShoppingBag className="w-5 h-5" />
              {product.isSubscription ? 'Subscribe Now' : 'Add to Cart'}
            </>
          )}
        </motion.button>
      </div>

      {/* How to Use (accordion) */}
      <div className="border border-secondary rounded-2xl overflow-hidden">
        <button
          onClick={() => setShowHowTo(!showHowTo)}
          className="w-full flex items-center justify-between p-4 text-left"
        >
          <span className="font-heading font-semibold text-dark">How to Use</span>
          <motion.div animate={{ rotate: showHowTo ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown className="w-5 h-5 text-dark/50" />
          </motion.div>
        </button>
        <motion.div
          initial={false}
          animate={{ height: showHowTo ? 'auto' : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="px-4 pb-4">
            <p className="text-dark/70 text-sm leading-relaxed">{product.howToUse}</p>
          </div>
        </motion.div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-sm border-t border-secondary shadow-2xl sm:hidden z-40">
        <motion.button
          onClick={handleAddToCart}
          whileTap={{ scale: 0.98 }}
          className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold text-lg transition-all ${
            added
              ? 'bg-green-500 text-white'
              : 'bg-accent text-white hover:bg-accent/90'
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          {added ? 'Added!' : product.isSubscription ? 'Subscribe Now' : `Add to Cart — ${formatPrice(product.price * quantity)}`}
        </motion.button>
      </div>
    </div>
  )
}
