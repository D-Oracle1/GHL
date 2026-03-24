'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'

const WHATSAPP_URL = 'https://wa.me/2348000000000?text=' + encodeURIComponent("Hello, I'm interested in your products. Can you help me?")

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-secondary to-primary/20 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="text-accent font-medium text-sm uppercase tracking-widest">Get in Touch</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-dark mt-2 mb-4">
              We&apos;d Love to Hear From You
            </h1>
            <p className="text-dark/60 max-w-lg mx-auto">
              Questions about our products? Need help with your order? Our team is here to help.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Contact Info */}
          <AnimatedSection variant="slideRight" className="space-y-8">
            <div>
              <h2 className="font-heading text-2xl font-bold text-dark mb-6">Contact Information</h2>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email Us', value: 'hello@graciousliving.com', href: 'mailto:hello@graciousliving.com' },
                  { icon: Phone, label: 'Call Us', value: '+234 800 000 0000', href: 'tel:+2348000000000' },
                  { icon: MapPin, label: 'Our Location', value: 'Lagos Island, Lagos, Nigeria', href: '#' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-start gap-4 p-4 bg-secondary/40 rounded-2xl hover:bg-secondary/70 transition-colors group"
                  >
                    <div className="w-11 h-11 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-dark/50 font-medium uppercase tracking-wide mb-0.5">{label}</p>
                      <p className="text-dark font-medium group-hover:text-accent transition-colors">{value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-gradient-to-br from-green-50 to-green-100/50 border border-green-200/60 rounded-3xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-dark text-lg mb-1">Chat on WhatsApp</h3>
                  <p className="text-dark/60 text-sm mb-4">
                    Get instant answers from our wellness consultants. Available Monday–Saturday, 8am–8pm.
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 bg-green-500 text-white px-5 py-3 rounded-2xl font-medium text-sm hover:bg-green-600 transition-colors cursor-pointer"
                    >
                      Start WhatsApp Chat
                    </motion.div>
                  </a>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-secondary/30 rounded-3xl p-6">
              <h3 className="font-heading font-semibold text-dark mb-4">Business Hours</h3>
              <div className="space-y-2 text-sm">
                {[
                  { day: 'Monday – Friday', hours: '8:00 AM – 6:00 PM' },
                  { day: 'Saturday', hours: '9:00 AM – 4:00 PM' },
                  { day: 'Sunday', hours: 'Closed' },
                ].map(({ day, hours }) => (
                  <div key={day} className="flex justify-between text-dark/70">
                    <span>{day}</span>
                    <span className="font-medium text-dark">{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection variant="slideLeft">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full min-h-[400px] text-center bg-secondary/20 rounded-3xl p-10"
              >
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle className="w-10 h-10 text-accent" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-dark mb-2">Message Sent!</h3>
                <p className="text-dark/60 max-w-sm">
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-accent font-medium hover:underline"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-heading text-2xl font-bold text-dark mb-2">Send a Message</h2>
                <p className="text-dark/60 text-sm mb-6">
                  We typically respond within 24 hours on business days.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-2xl border border-secondary bg-white text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+234 800 000 0000"
                      className="w-full px-4 py-3 rounded-2xl border border-secondary bg-white text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-2xl border border-secondary bg-white text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark mb-1.5">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us how we can help..."
                    className="w-full px-4 py-3 rounded-2xl border border-secondary bg-white text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className="w-full flex items-center justify-center gap-2 bg-accent text-white py-4 rounded-2xl font-semibold text-lg disabled:opacity-60 hover:bg-accent/90 transition-colors shadow-md"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
