export interface Testimonial {
  id: string
  name: string
  location: string
  avatar: string
  rating: number
  text: string
  product: string
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Adaeze Okonkwo',
    location: 'Lagos, Nigeria',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80',
    rating: 5,
    text: 'The Rose Glow Serum has completely transformed my skin! After just 3 weeks, my dark spots have faded significantly and my face literally glows. I\'ve received so many compliments at work. This is the best skincare investment I\'ve ever made.',
    product: 'Rose Glow Radiance Serum',
  },
  {
    id: 't2',
    name: 'Chioma Eze',
    location: 'Abuja, Nigeria',
    avatar: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=200&q=80',
    rating: 5,
    text: 'I\'ve been subscribing to the Longevity Box for 4 months now and it never disappoints. Every month feels like Christmas morning! The products are premium quality and perfectly curated. I\'ve discovered so many new favourites through this box.',
    product: 'The GHL Longevity Box',
  },
  {
    id: 't3',
    name: 'Fatima Al-Hassan',
    location: 'Kano, Nigeria',
    avatar: 'https://images.unsplash.com/photo-1564460576398-ef55d99548b2?w=200&q=80',
    rating: 5,
    text: 'The Marine Collagen Beauty Blend is absolutely incredible. My hair has stopped breaking, my nails are so strong, and my skin looks years younger. I mix it into my morning smoothie and can\'t imagine my routine without it now.',
    product: 'Marine Collagen Beauty Blend',
  },
  {
    id: 't4',
    name: 'Ngozi Adeyemi',
    location: 'Port Harcourt, Nigeria',
    avatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=200&q=80',
    rating: 5,
    text: 'As someone with very sensitive skin, I was hesitant to try new products. But GHL\'s Feminine Cleansing Wash has been a complete game changer. No irritation, perfectly balanced, and I feel so fresh and confident every single day.',
    product: 'Gentle Feminine Cleansing Wash',
  },
  {
    id: 't5',
    name: 'Blessing Nwosu',
    location: 'Enugu, Nigeria',
    avatar: 'https://images.unsplash.com/photo-1596346651906-b2e9a65f5b2d?w=200&q=80',
    rating: 4,
    text: 'The Botanical Face Cream is rich but absorbs beautifully. My dry patches are completely gone and my skin stays hydrated all day even in the harsh harmattan weather. The natural ingredients make me feel good about what I\'m putting on my skin.',
    product: 'Botanical Nourishing Face Cream',
  },
  {
    id: 't6',
    name: 'Temi Bankole',
    location: 'Ibadan, Nigeria',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&q=80',
    rating: 5,
    text: 'I started taking the Feminine Balance Probiotic Capsules after dealing with recurring issues for years. Within 6 weeks, everything had completely resolved. I wish I had found GHL sooner! The customer service is also wonderful and so supportive.',
    product: 'Feminine Balance Probiotic Capsules',
  },
]
