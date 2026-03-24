'use client'

import AnimatedSection from '@/components/ui/AnimatedSection'
import { motion } from 'framer-motion'
import { Leaf, FlaskConical, Heart, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: Leaf,
    title: 'Purely Natural',
    description:
      'Every product is formulated with 100% natural, sustainably sourced botanical ingredients. No parabens, sulphates, or harsh chemicals. Ever.',
    color: 'bg-accent/10 text-accent',
    delay: 0,
  },
  {
    icon: FlaskConical,
    title: 'Science-Backed',
    description:
      'Our formulations are developed by leading dermatologists and nutritionists, backed by clinical research and proven to deliver real, visible results.',
    color: 'bg-gold/10 text-gold',
    delay: 0.1,
  },
  {
    icon: Heart,
    title: 'Women-First',
    description:
      'Every product is designed exclusively for women\'s unique biology, hormonal needs, and wellness goals — because you deserve solutions made for you.',
    color: 'bg-primary/60 text-pink-600',
    delay: 0.2,
  },
  {
    icon: ShieldCheck,
    title: 'Certified Quality',
    description:
      'NAFDAC registered and ISO certified. Dermatologist tested and approved. You can trust every GHL product to be safe, effective, and premium quality.',
    color: 'bg-blue-50 text-blue-600',
    delay: 0.3,
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <span className="text-accent font-medium text-sm uppercase tracking-widest">Why GHL</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-dark mt-2 mb-4">
            The GHL Difference
          </h2>
          <p className="text-dark/60 max-w-xl mx-auto">
            We believe every woman deserves access to premium wellness products that truly work. Here&apos;s what sets us apart.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <AnimatedSection key={feature.title} delay={feature.delay} variant="slideUp">
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="bg-white border border-secondary rounded-3xl p-6 h-full hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 ${feature.color}`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-semibold text-dark text-lg mb-3">{feature.title}</h3>
                <p className="text-dark/60 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
