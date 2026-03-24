'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Star } from 'lucide-react'
import { testimonials } from '@/data/testimonials'
import AnimatedSection from '@/components/ui/AnimatedSection'

interface ReviewsProps {
  rating: number
  reviewCount: number
  productName: string
}

export default function Reviews({ rating, reviewCount, productName }: ReviewsProps) {
  // Filter relevant testimonials or show all
  const reviews = testimonials.slice(0, 4)

  return (
    <AnimatedSection className="py-12 border-t border-secondary">
      <h2 className="font-heading text-2xl font-bold text-dark mb-2">Customer Reviews</h2>
      <p className="text-dark/60 text-sm mb-8">
        {reviewCount} verified reviews for products from GHL
      </p>

      {/* Summary */}
      <div className="flex flex-col sm:flex-row gap-8 mb-10 p-6 bg-secondary/40 rounded-3xl">
        <div className="text-center">
          <p className="font-heading text-6xl font-bold text-dark">{rating}</p>
          <div className="flex justify-center mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i < Math.floor(rating) ? 'fill-gold text-gold' : 'text-dark/20'}`}
              />
            ))}
          </div>
          <p className="text-sm text-dark/60 mt-1">out of 5</p>
        </div>

        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((stars) => {
            const pct = stars === 5 ? 82 : stars === 4 ? 13 : stars === 3 ? 3 : stars === 2 ? 1 : 1
            return (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-sm text-dark/70 w-4">{stars}</span>
                <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: (5 - stars) * 0.1 }}
                    className="h-full bg-gold rounded-full"
                  />
                </div>
                <span className="text-sm text-dark/50 w-8 text-right">{pct}%</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Review Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {reviews.map((review, i) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-white border border-secondary rounded-3xl p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={review.avatar}
                  alt={review.name}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div>
                <p className="font-semibold text-dark text-sm">{review.name}</p>
                <p className="text-xs text-dark/50">{review.location}</p>
              </div>
              <div className="ml-auto flex">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-gold text-gold" />
                ))}
              </div>
            </div>
            <p className="text-dark/70 text-sm leading-relaxed line-clamp-4">{review.text}</p>
            <p className="text-xs text-accent/70 mt-2 font-medium">{review.product}</p>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  )
}
