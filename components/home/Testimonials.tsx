'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { testimonials } from '@/data/testimonials'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => {
    setDirection(-1)
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  }

  const next = () => {
    setDirection(1)
    setCurrent((c) => (c + 1) % testimonials.length)
  }

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  }

  const t = testimonials[current]

  return (
    <section className="py-20 bg-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <span className="text-accent font-medium text-sm uppercase tracking-widest">Real Stories</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-dark mt-2 mb-4">
            Women Who Transformed
          </h2>
          <p className="text-dark/60 max-w-xl mx-auto">
            Don&apos;t just take our word for it — hear from the thousands of women living their best lives with GHL.
          </p>
        </AnimatedSection>

        <div className="relative max-w-3xl mx-auto">
          <div className="overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-3xl shadow-lg p-8 sm:p-10 text-center"
              >
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="font-heading text-dark text-xl sm:text-2xl leading-relaxed mb-8 italic">
                  &ldquo;{t.text}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-center gap-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-dark">{t.name}</p>
                    <p className="text-sm text-dark/60">{t.location}</p>
                    <p className="text-xs text-accent mt-0.5">{t.product}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              onClick={prev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-dark/60 hover:text-accent transition-colors border border-primary/40"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1)
                    setCurrent(i)
                  }}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 h-3 bg-accent' : 'w-3 h-3 bg-dark/20 hover:bg-dark/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-dark/60 hover:text-accent transition-colors border border-primary/40"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Stats row */}
        <AnimatedSection className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto text-center">
          {[
            { value: '25,000+', label: 'Happy Customers' },
            { value: '4.9/5.0', label: 'Average Rating' },
            { value: '98%', label: 'Would Recommend' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="font-heading text-3xl font-bold text-dark mb-1">{value}</p>
              <p className="text-sm text-dark/60">{label}</p>
            </div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  )
}
