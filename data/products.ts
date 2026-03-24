export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  category: 'beauty' | 'wellness' | 'feminine' | 'longevity'
  categoryLabel: string
  description: string
  benefits: string[]
  howToUse: string
  inStock: boolean
  featured: boolean
  isSubscription?: boolean
  rating: number
  reviewCount: number
  badge?: string
}

export const products: Product[] = [
  {
    id: 'rose-glow-serum',
    name: 'Rose Glow Radiance Serum',
    price: 18500,
    originalPrice: 24000,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80',
    ],
    category: 'beauty',
    categoryLabel: 'Beauty & Skincare',
    description:
      'Infused with pure rose hip oil and vitamin C, this luxurious serum delivers deep hydration and brightens skin tone. Our proprietary blend of botanical extracts helps reduce the appearance of dark spots, fine lines, and uneven skin tone—leaving you with a radiant, healthy glow that lasts all day.',
    benefits: [
      'Brightens and evens skin tone within 2 weeks',
      'Deep hydration for up to 24 hours',
      'Reduces dark spots and hyperpigmentation',
      'Antioxidant protection from environmental stressors',
      'Lightweight, non-greasy formula suitable for all skin types',
      '100% natural botanical ingredients',
    ],
    howToUse:
      'Apply 3–4 drops to cleansed face and neck morning and evening. Gently pat into skin until fully absorbed. Follow with your favourite moisturiser and SPF in the morning. For best results, use consistently for at least 4 weeks.',
    inStock: true,
    featured: true,
    rating: 4.9,
    reviewCount: 243,
    badge: 'Best Seller',
  },
  {
    id: 'botanical-face-cream',
    name: 'Botanical Nourishing Face Cream',
    price: 14500,
    originalPrice: 18000,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',
      'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=800&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80',
    ],
    category: 'beauty',
    categoryLabel: 'Beauty & Skincare',
    description:
      'A rich yet lightweight daily moisturiser formulated with shea butter, aloe vera, and African botanical extracts. This cream works while you sleep and all day long to repair, restore, and protect your skin barrier—delivering visible improvements in texture and suppleness from the very first use.',
    benefits: [
      'Restores and strengthens the skin barrier',
      'Visibly plumps and smooths fine lines',
      'Suitable for sensitive, dry, and combination skin',
      'Packed with vitamins A, E, and F',
      'Free from parabens, sulphates, and mineral oils',
      'Dermatologist tested and approved',
    ],
    howToUse:
      'Cleanse your face thoroughly. Take a small amount (pea-sized) and warm between fingertips. Apply gently using upward circular motions to face and neck. Use morning and night. For daytime, follow with SPF 30 or higher.',
    inStock: true,
    featured: true,
    rating: 4.7,
    reviewCount: 189,
    badge: 'New',
  },
  {
    id: 'charcoal-clay-mask',
    name: 'Activated Charcoal Detox Mask',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
      'https://images.unsplash.com/photo-1591019479261-1a103585c559?w=800&q=80',
      'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=800&q=80',
      'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&q=80',
    ],
    category: 'beauty',
    categoryLabel: 'Beauty & Skincare',
    description:
      'A powerful deep-cleansing mask combining activated charcoal, kaolin clay, and tea tree extract to draw out impurities, unclog pores, and purify skin. This weekly treatment targets acne-prone areas, minimises pore appearance, and leaves skin feeling incredibly clean, fresh, and balanced.',
    benefits: [
      'Deeply unclogs and minimises pore appearance',
      'Removes excess oil and environmental toxins',
      'Calms redness and inflammation',
      'Gentle enough for weekly use',
      'Tea tree provides natural antibacterial action',
      'Leaves skin silky smooth after every use',
    ],
    howToUse:
      'Apply an even layer to cleansed, dry skin avoiding the eye area. Leave on for 10–15 minutes until fully dry. Rinse with warm water using gentle circular motions. Pat dry and follow with your usual moisturiser. Use 1–2 times per week for optimal results.',
    inStock: true,
    featured: false,
    rating: 4.6,
    reviewCount: 127,
  },
  {
    id: 'collagen-beauty-blend',
    name: 'Marine Collagen Beauty Blend',
    price: 32000,
    originalPrice: 38000,
    image: 'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=800&q=80',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
      'https://images.unsplash.com/photo-1614859324967-c559d7272d39?w=800&q=80',
      'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=800&q=80',
    ],
    category: 'wellness',
    categoryLabel: 'Supplements & Wellness',
    description:
      'Premium hydrolysed marine collagen peptides combined with vitamin C, hyaluronic acid, and biotin for comprehensive beauty and wellness support from the inside out. This unflavoured powder mixes easily into any drink and supports skin elasticity, hair strength, nail growth, and joint health.',
    benefits: [
      'Boosts skin elasticity and reduces wrinkles',
      'Promotes stronger, faster-growing hair and nails',
      'Supports joint and bone health',
      'Enhances gut lining integrity',
      'Sustainably sourced from deep-sea fish',
      'Clinically proven collagen peptide concentration',
    ],
    howToUse:
      'Mix one scoop (10g) into 200ml of your favourite hot or cold beverage—water, juice, smoothies, or coffee. Stir until completely dissolved. Take once daily, ideally in the morning on an empty stomach for maximum absorption. Store in a cool, dry place.',
    inStock: true,
    featured: true,
    rating: 4.8,
    reviewCount: 312,
    badge: 'Best Seller',
  },
  {
    id: 'immune-wellness-capsules',
    name: 'Daily Immune & Energy Capsules',
    price: 22000,
    image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&q=80',
      'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80',
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&q=80',
    ],
    category: 'wellness',
    categoryLabel: 'Supplements & Wellness',
    description:
      'A scientifically formulated daily supplement combining zinc, vitamin D3, elderberry extract, ashwagandha, and B-complex vitamins. This comprehensive formula supports immune resilience, sustained energy levels, stress adaptation, and overall vitality—perfect for the modern active woman.',
    benefits: [
      'Strengthens immune system defence mechanisms',
      'Boosts natural energy without caffeine or stimulants',
      'Reduces stress and supports adrenal function',
      'Improves mental focus and cognitive clarity',
      'Supports hormonal balance and mood stability',
      'Vegan-friendly, no artificial fillers or binders',
    ],
    howToUse:
      'Take 2 capsules daily with a meal and a full glass of water. For best results, take consistently at the same time each day. Do not exceed the recommended dose. Consult your healthcare provider if pregnant, breastfeeding, or on medication.',
    inStock: true,
    featured: false,
    rating: 4.7,
    reviewCount: 201,
  },
  {
    id: 'feminine-wash',
    name: 'Gentle Feminine Cleansing Wash',
    price: 9500,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      'https://images.unsplash.com/photo-1562887245-11dcbce9edfc?w=800&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
    ],
    category: 'feminine',
    categoryLabel: 'Feminine Care',
    description:
      'A pH-balanced, gynaecologist-approved intimate wash formulated with natural prebiotics, aloe vera, and chamomile to gently cleanse and protect your intimate area. Free from harsh chemicals, fragrances, and dyes, this wash maintains your natural microbiome while leaving you feeling fresh, comfortable, and confident.',
    benefits: [
      'Maintains healthy vaginal pH balance (3.8–4.5)',
      'Supports beneficial microbiome with prebiotics',
      'Soothes irritation, itching, and discomfort',
      'Gentle enough for daily use',
      'Hypoallergenic and fragrance-free',
      'Gynaecologist tested and recommended',
    ],
    howToUse:
      'Use a small amount on clean hands or a soft cloth. Gently cleanse the external intimate area only—do not use internally. Rinse thoroughly with warm water. Use once or twice daily as part of your personal hygiene routine. Avoid contact with eyes.',
    inStock: true,
    featured: false,
    rating: 4.9,
    reviewCount: 456,
    badge: 'Top Rated',
  },
  {
    id: 'feminine-balance-capsules',
    name: 'Feminine Balance Probiotic Capsules',
    price: 26500,
    originalPrice: 31000,
    image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80',
      'https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&q=80',
      'https://images.unsplash.com/photo-1554344728-77cf90d9ed26?w=800&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    ],
    category: 'feminine',
    categoryLabel: 'Feminine Care',
    description:
      'A targeted probiotic blend specifically designed for women\'s intimate health, featuring 10 billion CFU of clinically studied Lactobacillus strains. This powerful formula helps restore and maintain vaginal flora balance, supports urinary tract health, and promotes overall feminine wellness from the inside out.',
    benefits: [
      'Restores and maintains healthy vaginal flora',
      'Prevents and reduces recurrent BV and yeast infections',
      'Supports urinary tract health',
      'Boosts gut health and digestive comfort',
      'Reduces bloating and menstrual discomfort',
      '10 billion CFU with guaranteed potency until expiry',
    ],
    howToUse:
      'Take 1 capsule daily with food and water. For acute imbalance, take 2 capsules daily for the first 2 weeks. Refrigerate after opening to maintain probiotic potency. Continue use for at least 3 months for lasting results. Safe for long-term daily use.',
    inStock: true,
    featured: true,
    rating: 4.8,
    reviewCount: 298,
    badge: 'New',
  },
  {
    id: 'longevity-box',
    name: 'The GHL Longevity Box',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=800&q=80',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
      'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=800&q=80',
    ],
    category: 'longevity',
    categoryLabel: 'Longevity Box',
    description:
      'Our premium monthly subscription box is meticulously curated by wellness experts to support your complete health journey. Each box contains 5–7 full-size products tailored to your wellness goals—including skincare, supplements, feminine care, and lifestyle essentials. Delivered to your door every month with personalisation options available.',
    benefits: [
      '5–7 full-size premium wellness products monthly',
      'Personalised to your specific wellness goals',
      'Save up to 35% compared to buying individually',
      'Exclusive subscriber-only products and early launches',
      'Free express delivery on every box',
      'Flexible—pause, skip, or cancel anytime',
    ],
    howToUse:
      'Complete your wellness profile during sign-up to receive your first personalised box. Your box ships on the 1st of every month. Each box includes a personalised wellness guide with detailed instructions for every product. Manage your subscription anytime through your account dashboard.',
    inStock: true,
    featured: true,
    isSubscription: true,
    rating: 5.0,
    reviewCount: 524,
    badge: 'Subscribe & Save',
  },
]

export const getFeaturedProducts = (): Product[] =>
  products.filter((p) => p.featured)

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id)

export const getProductsByCategory = (
  category: Product['category']
): Product[] => products.filter((p) => p.category === category)

export const getRelatedProducts = (
  product: Product,
  limit = 4
): Product[] =>
  products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit)
