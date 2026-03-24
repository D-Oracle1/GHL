'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-secondary via-white to-primary/30">
      {/* Background decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-primary/60 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Nurturing Beauty. Empowering Wellness.
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-dark leading-tight mb-6"
          >
            Feel Beautiful.{' '}
            <span className="text-accent">Live Longer.</span>{' '}
            Stay Healthy.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-dark/70 text-lg leading-relaxed mb-8 max-w-lg"
          >
            Premium natural wellness products crafted exclusively for women. From radiant skincare to science-backed supplements — everything you need to look and feel your absolute best.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/shop">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-accent/90 transition-colors cursor-pointer"
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </Link>
            <Link href="/about">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 border-2 border-dark/20 text-dark px-8 py-4 rounded-full font-semibold text-lg hover:border-accent hover:text-accent transition-all cursor-pointer"
              >
                Our Story
              </motion.div>
            </Link>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-6 mt-10 text-sm text-dark/60"
          >
            {['25,000+ Happy Women', '100% Natural', 'Dermatologist Approved'].map((badge) => (
              <div key={badge} className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                {badge}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating Images */}
        <div className="relative hidden lg:flex items-center justify-center h-[540px]">
          {/* Main large image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute w-72 h-80 rounded-3xl overflow-hidden shadow-2xl"
            style={{ top: '10%', left: '15%' }}
          >
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Image
                src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80"
                alt="GHL Beauty Products"
                width={288}
                height={320}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Secondary image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute w-52 h-60 rounded-3xl overflow-hidden shadow-xl border-4 border-white"
            style={{ bottom: '8%', right: '8%' }}
          >
            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=400&q=80"
                alt="GHL Wellness"
                width={208}
                height={240}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Floating badge - Best Seller */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 20 }}
            className="absolute bg-white rounded-2xl shadow-lg p-3 border border-primary/30"
            style={{ top: '22%', right: '5%' }}
          >
            <p className="text-xs font-semibold text-dark">⭐ 4.9/5.0</p>
            <p className="text-xs text-dark/60">25k+ Reviews</p>
          </motion.div>

          {/* Floating badge - Natural */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, type: 'spring', stiffness: 260, damping: 20 }}
            className="absolute bg-accent text-white rounded-2xl shadow-lg p-3"
            style={{ bottom: '28%', left: '5%' }}
          >
            <p className="text-xs font-semibold">100% Natural</p>
            <p className="text-xs opacity-80">Ingredients</p>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-dark/40"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-dark/40 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
