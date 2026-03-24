'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Check, ArrowRight, Gift, RotateCcw, Truck } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'

const features = [
  '5–7 full-size premium products monthly',
  'Personalised to your wellness profile',
  'Save up to 35% vs buying individually',
  'Exclusive subscriber-only launches',
  'Free express delivery every month',
  'Pause or cancel anytime — no penalties',
]

const perks = [
  { icon: Gift, label: 'Curated Monthly' },
  { icon: RotateCcw, label: 'Flexible Plan' },
  { icon: Truck, label: 'Free Delivery' },
]

export default function LongevityBox() {
  return (
    <section className="py-20 bg-gradient-to-br from-dark via-[#1a1a1a] to-[#2d2d1a] relative overflow-hidden">
      {/* Gold accents */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-60" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Content */}
          <AnimatedSection variant="slideRight">
            <div className="inline-flex items-center gap-2 bg-gold/20 text-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Premium Subscription
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
              The GHL{' '}
              <span className="text-gold">Longevity Box</span>
            </h2>

            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Your complete wellness journey in one luxurious monthly box. Curated by wellness experts, personalised for you, delivered with love.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-2.5"
                >
                  <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-gold" />
                  </div>
                  <span className="text-white/80 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Perks */}
            <div className="flex gap-6 mb-8">
              {perks.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 text-center">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-white/60 text-xs">{label}</span>
                </div>
              ))}
            </div>

            {/* Price & CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div>
                <p className="text-white/60 text-sm mb-0.5">Starting from</p>
                <div className="flex items-baseline gap-1">
                  <span className="font-heading text-4xl font-bold text-gold">₦45,000</span>
                  <span className="text-white/60 text-sm">/month</span>
                </div>
              </div>
              <Link href="/product/longevity-box">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-gold text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gold/90 transition-colors shadow-lg cursor-pointer"
                >
                  Subscribe Now
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </Link>
            </div>
          </AnimatedSection>

          {/* Image */}
          <AnimatedSection variant="slideLeft">
            <motion.div
              className="relative"
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-4 rounded-3xl bg-gradient-to-br from-gold/30 to-transparent blur-xl" />
                <div className="relative rounded-3xl overflow-hidden border border-gold/20 shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=700&q=80"
                    alt="GHL Longevity Box"
                    width={500}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
                </div>

                {/* Floating stat cards */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4"
                >
                  <p className="text-xs text-dark/60 mb-0.5">Monthly Subscribers</p>
                  <p className="font-heading font-bold text-dark text-xl">12,400+</p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -top-4 -right-4 bg-gold text-white rounded-2xl shadow-xl p-4"
                >
                  <p className="text-xs opacity-80 mb-0.5">Avg. Rating</p>
                  <p className="font-heading font-bold text-xl">⭐ 5.0</p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
