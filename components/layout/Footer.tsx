'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Leaf, Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const shopLinks = [
  { href: '/shop?category=beauty', label: 'Beauty & Skincare' },
  { href: '/shop?category=wellness', label: 'Supplements & Wellness' },
  { href: '/shop?category=feminine', label: 'Feminine Care' },
  { href: '/shop?category=longevity', label: 'Longevity Box' },
]

const companyLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/blog', label: 'Blog & Wellness Tips' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/shop', label: 'All Products' },
]

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-secondary pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-heading text-xl font-bold text-dark">GHL</span>
                <p className="text-xs text-dark/60 leading-none">Gracious Healthy Living</p>
              </div>
            </Link>
            <p className="text-dark/70 text-sm leading-relaxed mb-5">
              Nurturing Beauty. Empowering Wellness. Premium natural products designed specifically for women who choose to thrive.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-dark/60 hover:text-accent hover:shadow-md transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-heading font-semibold text-dark mb-4 text-base">Shop</h3>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-dark/70 hover:text-accent text-sm transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-heading font-semibold text-dark mb-4 text-base">Company</h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-dark/70 hover:text-accent text-sm transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-sm text-dark/70">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <a href="mailto:hello@graciousliving.com" className="hover:text-accent transition-colors">
                  hello@graciousliving.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-dark/70">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <span>+234 800 000 0000</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-dark/70">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <span>Lagos, Nigeria</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-heading font-semibold text-dark mb-2 text-base">Stay Radiant</h3>
            <p className="text-sm text-dark/70 mb-4">
              Join 25,000+ women getting weekly wellness tips, exclusive offers, and early product launches.
            </p>
            {subscribed ? (
              <div className="bg-accent/10 border border-accent/20 rounded-2xl p-4 text-center">
                <p className="text-accent font-medium text-sm">You&apos;re in! Check your inbox.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-primary/60 bg-white text-sm text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-accent text-white py-3 rounded-xl text-sm font-medium hover:bg-accent/90 transition-colors"
                >
                  Subscribe Free
                </motion.button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/40 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-dark/50">
            © {new Date().getFullYear()} Gracious Healthy Living. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-dark/50">
            <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-accent transition-colors">Returns Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
