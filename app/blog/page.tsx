import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, User, ArrowRight } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { blogPosts } from '@/data/blog-posts'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Wellness tips, skincare science, feminine health guides, and lifestyle inspiration from the GHL team.',
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts

  return (
    <div className="pt-24 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-14">
          <span className="text-accent font-medium text-sm uppercase tracking-widest">Wellness Insights</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-dark mt-2 mb-4">
            The GHL Wellness Blog
          </h1>
          <p className="text-dark/60 max-w-xl mx-auto">
            Expert tips, science-backed guides, and real stories to help you live your healthiest, most radiant life.
          </p>
        </AnimatedSection>

        {/* Featured Post */}
        <AnimatedSection className="mb-12">
          <Link href={`/blog/${featured.slug}`}>
            <div className="group grid grid-cols-1 lg:grid-cols-2 gap-0 bg-secondary/30 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative aspect-[4/3] lg:aspect-auto">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="p-8 sm:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Featured
                  </span>
                  <span className="text-xs text-accent/80 font-medium">{featured.category}</span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-dark mb-4 leading-tight group-hover:text-accent transition-colors">
                  {featured.title}
                </h2>
                <p className="text-dark/60 leading-relaxed mb-6 line-clamp-3">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-dark/50 mb-6">
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    {featured.author}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {featured.readTime} min read
                  </div>
                </div>
                <div className="flex items-center gap-2 text-accent font-medium group-hover:gap-3 transition-all">
                  Read Article <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </Link>
        </AnimatedSection>

        {/* Other Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <AnimatedSection key={post.id} delay={i * 0.1} variant="slideUp">
              <Link href={`/blog/${post.slug}`}>
                <div className="group bg-white border border-secondary/60 rounded-3xl overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-white/90 text-accent text-xs font-semibold px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-heading font-semibold text-dark text-lg mb-2 leading-snug group-hover:text-accent transition-colors line-clamp-2 flex-1">
                      {post.title}
                    </h3>
                    <p className="text-dark/60 text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-dark/50 mt-auto pt-4 border-t border-secondary/60">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime} min
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  )
}
