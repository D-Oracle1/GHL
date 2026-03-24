'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingBag, ArrowLeft, CheckCircle, Lock, Shield, CreditCard } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/utils'

type Step = 'info' | 'payment' | 'confirmation'

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const [step, setStep] = useState<Step>('info')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', country: 'Nigeria',
  })

  const subtotal = total
  const shipping = subtotal > 30000 ? 0 : 2500
  const orderTotal = subtotal + shipping

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep('payment')
  }

  const handlePayment = async () => {
    setLoading(true)
    // Mock Paystack payment flow
    await new Promise((r) => setTimeout(r, 2000))
    setLoading(false)
    setStep('confirmation')
    clearCart()
  }

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center px-4"
        >
          <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-accent" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-dark mb-3">Order Confirmed!</h1>
          <p className="text-dark/60 mb-3 leading-relaxed">
            Thank you for your order. We&apos;ve sent a confirmation to <strong>{form.email || 'your email'}</strong>.
          </p>
          <p className="text-dark/60 mb-8">
            Your order will be delivered within <strong>3–5 business days</strong>.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/shop">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-accent text-white px-8 py-3 rounded-2xl font-semibold hover:bg-accent/90 transition-colors cursor-pointer"
              >
                Continue Shopping
              </motion.div>
            </Link>
            <Link href="/">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="border-2 border-secondary text-dark px-8 py-3 rounded-2xl font-semibold hover:border-accent hover:text-accent transition-all cursor-pointer"
              >
                Back to Home
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  if (items.length === 0 && step === 'info') {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-white flex items-center justify-center">
        <div className="text-center px-4">
          <ShoppingBag className="w-16 h-16 text-dark/20 mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-bold text-dark mb-2">Your cart is empty</h2>
          <p className="text-dark/60 mb-6">Add some products before checking out.</p>
          <Link href="/shop">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="inline-block bg-accent text-white px-8 py-3 rounded-2xl font-semibold hover:bg-accent/90 transition-colors cursor-pointer"
            >
              Browse Products
            </motion.div>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link href="/shop" className="flex items-center gap-1.5 text-dark/60 hover:text-accent transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </Link>
        </div>

        <h1 className="font-heading text-3xl font-bold text-dark mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-10">
          {(['info', 'payment'] as const).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                step === s || (s === 'info' && step === 'payment') ? 'bg-accent text-white' : 'bg-secondary text-dark/50'
              }`}>
                {i + 1}
              </div>
              <span className={`text-sm font-medium ${step === s ? 'text-dark' : 'text-dark/50'}`}>
                {s === 'info' ? 'Your Info' : 'Payment'}
              </span>
              {i < 1 && <div className="w-8 h-px bg-secondary mx-1" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 'info' ? (
              <motion.form
                key="info"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onSubmit={handleInfoSubmit}
                className="space-y-5"
              >
                <h2 className="font-heading font-semibold text-dark text-xl mb-6">Delivery Information</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: 'firstName', label: 'First Name', placeholder: 'Ada' },
                    { id: 'lastName', label: 'Last Name', placeholder: 'Okonkwo' },
                  ].map(({ id, label, placeholder }) => (
                    <div key={id}>
                      <label className="block text-sm font-medium text-dark mb-1.5">{label} *</label>
                      <input
                        required
                        type="text"
                        placeholder={placeholder}
                        value={form[id as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl border border-secondary text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                      />
                    </div>
                  ))}
                </div>

                {[
                  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'ada@email.com' },
                  { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+234 800 000 0000' },
                  { id: 'address', label: 'Delivery Address', type: 'text', placeholder: '12 Admiralty Way, Lekki Phase 1' },
                ].map(({ id, label, type, placeholder }) => (
                  <div key={id}>
                    <label className="block text-sm font-medium text-dark mb-1.5">{label} *</label>
                    <input
                      required
                      type={type}
                      placeholder={placeholder}
                      value={form[id as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [id]: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-secondary text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                    />
                  </div>
                ))}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: 'city', label: 'City', placeholder: 'Lagos' },
                    { id: 'state', label: 'State', placeholder: 'Lagos State' },
                  ].map(({ id, label, placeholder }) => (
                    <div key={id}>
                      <label className="block text-sm font-medium text-dark mb-1.5">{label} *</label>
                      <input
                        required
                        type="text"
                        placeholder={placeholder}
                        value={form[id as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl border border-secondary text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                      />
                    </div>
                  ))}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-accent text-white py-4 rounded-2xl font-semibold text-lg hover:bg-accent/90 transition-colors shadow-md mt-2"
                >
                  Continue to Payment
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="font-heading font-semibold text-dark text-xl mb-6">Payment</h2>

                {/* Paystack Mock */}
                <div className="bg-secondary/40 rounded-3xl p-6 border border-secondary">
                  <div className="flex items-center gap-3 mb-4">
                    <CreditCard className="w-6 h-6 text-accent" />
                    <h3 className="font-semibold text-dark">Pay with Paystack</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-dark mb-1.5">Card Number</label>
                      <input
                        type="text"
                        placeholder="5399 8300 0000 0000"
                        className="w-full px-4 py-3 rounded-2xl border border-secondary bg-white text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-dark mb-1.5">Expiry</label>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          className="w-full px-4 py-3 rounded-2xl border border-secondary bg-white text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-dark mb-1.5">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-3 rounded-2xl border border-secondary bg-white text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4 text-xs text-dark/50">
                    <Lock className="w-3.5 h-3.5" />
                    Your payment is secured and encrypted by Paystack
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-2xl border border-accent/10">
                  <Shield className="w-5 h-5 text-accent flex-shrink-0" />
                  <p className="text-sm text-dark/70">
                    100% secure checkout. Your data is never stored or shared.
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep('info')}
                    className="flex-1 border-2 border-secondary text-dark py-4 rounded-2xl font-semibold hover:border-accent hover:text-accent transition-all"
                  >
                    Back
                  </button>
                  <motion.button
                    onClick={handlePayment}
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.02 }}
                    whileTap={{ scale: loading ? 1 : 0.98 }}
                    className="flex-1 sm:flex-[2] bg-accent text-white py-4 rounded-2xl font-semibold text-lg disabled:opacity-70 hover:bg-accent/90 transition-colors shadow-md flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      `Pay ${formatPrice(orderTotal)}`
                    )}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-secondary/30 rounded-3xl p-6 sticky top-28">
              <h2 className="font-heading font-semibold text-dark text-lg mb-5">Order Summary</h2>

              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-secondary flex-shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-dark line-clamp-2 leading-snug">{item.product.name}</p>
                      <p className="text-sm text-accent font-semibold mt-1">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-primary/40 pt-4 space-y-2.5">
                <div className="flex justify-between text-sm text-dark/70">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-dark/70">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-accent font-medium">Free</span> : formatPrice(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-dark/50">Free shipping on orders above ₦30,000</p>
                )}
                <div className="border-t border-primary/40 pt-2.5 flex justify-between font-semibold text-dark text-base">
                  <span>Total</span>
                  <span>{formatPrice(orderTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
