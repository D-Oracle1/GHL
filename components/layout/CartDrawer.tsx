'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/utils'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total, itemCount } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-secondary">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-accent" />
                <h2 className="font-heading font-semibold text-dark text-lg">
                  Your Cart ({itemCount})
                </h2>
              </div>
              <motion.button
                onClick={closeCart}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-1.5 text-dark/60 hover:text-dark hover:bg-secondary rounded-lg transition-all"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center py-16"
                >
                  <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag className="w-9 h-9 text-dark/30" />
                  </div>
                  <h3 className="font-heading font-semibold text-dark text-lg mb-2">Your cart is empty</h3>
                  <p className="text-dark/60 text-sm mb-6">Discover our premium wellness products</p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="bg-accent text-white px-6 py-3 rounded-full font-medium hover:bg-accent/90 transition-colors"
                  >
                    Shop Now
                  </Link>
                </motion.div>
              ) : (
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      className="flex gap-3 bg-secondary/40 rounded-2xl p-3"
                    >
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-secondary">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-dark text-sm leading-snug line-clamp-2 mb-1">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-dark/60 mb-2">{item.product.categoryLabel}</p>
                        <p className="font-semibold text-accent text-sm">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-dark/70 hover:text-accent border border-primary/40 transition-colors shadow-sm"
                          >
                            <Minus className="w-3 h-3" />
                          </motion.button>
                          <span className="w-6 text-center text-sm font-semibold text-dark">
                            {item.quantity}
                          </span>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-dark/70 hover:text-accent border border-primary/40 transition-colors shadow-sm"
                          >
                            <Plus className="w-3 h-3" />
                          </motion.button>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeItem(item.product.id)}
                            className="ml-auto w-7 h-7 bg-white rounded-full flex items-center justify-center text-dark/40 hover:text-red-500 border border-primary/40 transition-colors shadow-sm"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3 h-3" />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-secondary p-5 space-y-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-dark/70 text-sm">Subtotal</span>
                  <span className="font-semibold text-dark">{formatPrice(total)}</span>
                </div>
                <p className="text-xs text-dark/50 -mt-2">Shipping calculated at checkout</p>
                <Link href="/checkout" onClick={closeCart}>
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full bg-accent text-white py-4 rounded-2xl font-semibold text-center hover:bg-accent/90 transition-colors cursor-pointer shadow-sm"
                  >
                    Proceed to Checkout
                  </motion.div>
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full text-dark/70 py-2 text-sm hover:text-accent transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
