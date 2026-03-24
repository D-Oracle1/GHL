import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/lib/cart-context'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CartDrawer from '@/components/layout/CartDrawer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'

export const metadata: Metadata = {
  title: {
    default: 'Gracious Healthy Living — Nurturing Beauty. Empowering Wellness.',
    template: '%s | Gracious Healthy Living',
  },
  description:
    'Premium natural wellness products designed for women. Skincare, supplements, feminine care, and monthly subscription boxes. Feel beautiful, live longer, stay healthy.',
  keywords: [
    'wellness products Nigeria',
    'natural skincare',
    'collagen supplement',
    'feminine care',
    'longevity box',
    'women health',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Gracious Healthy Living',
    title: 'Gracious Healthy Living — Nurturing Beauty. Empowering Wellness.',
    description:
      'Premium natural wellness products designed for women who choose to thrive.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gracious Healthy Living',
    description: 'Nurturing Beauty. Empowering Wellness.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-white text-dark overflow-x-hidden">
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  )
}
