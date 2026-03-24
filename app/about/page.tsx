import type { Metadata } from 'next'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Heart, Leaf, Users, Award, Target, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'The story of Gracious Healthy Living — a brand built to nurture beauty and empower wellness for women everywhere.',
}

const values = [
  { icon: Leaf, title: 'Natural First', description: 'Every ingredient is chosen for its purity, efficacy, and sustainability.' },
  { icon: Heart, title: 'Women-Centred', description: 'Everything we create is designed with women\'s unique biology and needs in mind.' },
  { icon: Award, title: 'Premium Quality', description: 'We never compromise. Every product meets the highest quality and safety standards.' },
  { icon: Target, title: 'Results-Driven', description: 'We are committed to products that deliver real, measurable, visible results.' },
]

const stats = [
  { value: '25,000+', label: 'Women Served' },
  { value: '8+', label: 'Premium Products' },
  { value: '4.9/5', label: 'Average Rating' },
  { value: '98%', label: 'Repurchase Rate' },
]

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-secondary to-primary/30 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Our Story
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-dark mb-6 leading-tight">
              Built for Women.<br />
              <span className="text-accent">By Women Who Care.</span>
            </h1>
            <p className="text-dark/70 text-xl leading-relaxed max-w-2xl mx-auto">
              Gracious Healthy Living was born from a simple belief: every woman deserves access to premium wellness products that actually work — without compromise.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection variant="slideRight">
              <div className="relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80"
                    alt="GHL Founder"
                    width={600}
                    height={450}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-accent text-white rounded-3xl p-5 shadow-xl">
                  <p className="font-heading font-bold text-2xl">2019</p>
                  <p className="text-sm opacity-90">Founded in Lagos</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection variant="slideLeft">
              <span className="text-accent font-medium text-sm uppercase tracking-widest">The Beginning</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-dark mt-3 mb-6">
                From a Personal Journey to a Movement
              </h2>
              <div className="space-y-4 text-dark/70 leading-relaxed">
                <p>
                  GHL was founded in 2019 by a group of Nigerian women who were frustrated by the wellness industry&apos;s one-size-fits-all approach. They saw women struggling to find products that truly understood their skin, their biology, and their unique needs.
                </p>
                <p>
                  After years of working with dermatologists, nutritionists, and women&apos;s health specialists across Africa, they developed a range of products that blended the best of modern science with the wisdom of African botanical traditions.
                </p>
                <p>
                  Today, GHL is trusted by over 25,000 women across Nigeria and beyond. Our mission remains unchanged: to help every woman feel beautiful, live longer, and stay healthy — on her own terms.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <span className="text-accent font-medium text-sm uppercase tracking-widest">What Drives Us</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-dark mt-2 mb-4">
              Our Mission & Values
            </h2>
            <p className="text-dark/60 max-w-xl mx-auto">
              Every decision we make — every ingredient we choose, every product we formulate — is guided by these core beliefs.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1} variant="slideUp">
                <div className="bg-white rounded-3xl p-6 text-center h-full border border-secondary/60 hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <v.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-heading font-semibold text-dark text-lg mb-2">{v.title}</h3>
                  <p className="text-dark/60 text-sm leading-relaxed">{v.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-accent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1}>
                <p className="font-heading text-4xl sm:text-5xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Community */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <span className="text-accent font-medium text-sm uppercase tracking-widest">The Community</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-dark mt-3 mb-6">
                Join 25,000 Women Living Graciously
              </h2>
              <p className="text-dark/70 leading-relaxed mb-6">
                GHL is more than a product brand — we are a community of women committed to showing up fully for themselves. From wellness beginners to health veterans, every woman belongs here.
              </p>
              <p className="text-dark/70 leading-relaxed mb-8">
                Through our blog, social community, and monthly Longevity Box, we share knowledge, celebrate victories, and support each other on the journey to becoming our healthiest, most radiant selves.
              </p>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[
                    'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&q=80',
                    'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=100&q=80',
                    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80',
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
                  ].map((src, i) => (
                    <div key={i} className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                      <Image src={src} alt="Community member" fill className="object-cover" sizes="40px" />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Users key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="text-sm text-dark/60">25,000+ members strong</span>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection variant="slideLeft">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-3xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80"
                    alt="GHL products"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden mt-8">
                  <Image
                    src="https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=400&q=80"
                    alt="GHL wellness"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden -mt-8">
                  <Image
                    src="https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=400&q=80"
                    alt="GHL supplement"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80"
                    alt="GHL feminine care"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  )
}
