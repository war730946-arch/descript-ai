// Client-side AI - works instantly, no server needed!
// This runs directly in the browser

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)] }

export function generateClientSide(params) {
  const { productName, category, features, tone, keywords, language } = params
  const kw = keywords || ''
  const cat = category || 'Product'

  // Headline
  const headline = pick([
    `${productName} - ${pick(['Premium', 'Best', 'Top Quality', 'Professional', 'Ultimate'])} ${cat}`,
    `${pick(['Buy', 'Shop', 'Get'])} ${productName} | ${pick(['Best Price', 'Top Quality', 'Premium'])} ${cat}`,
    `${productName}: ${pick(['Quality You Can Trust', 'Perfect Choice', 'Best Value', 'Top Rated'])}`,
  ])

  // Description
  const intros = [
    `Looking for the best ${cat.toLowerCase()}? Meet ${productName}.`,
    `Welcome to a better experience with ${productName}.`,
    `${productName} is designed for those who want the best ${cat.toLowerCase()} experience.`,
    `Discover why ${productName} is the top choice for ${cat.toLowerCase()} lovers.`,
  ]
  const bodies = [
    `Made with quality materials and expert craftsmanship, this ${cat.toLowerCase()} delivers exceptional performance. Every detail is designed to make your experience better.`,
    `What makes ${productName} special is our commitment to quality. We use only the best materials to create a product that lasts and performs.`,
    `From the moment you use ${productName}, you will feel the difference. Premium quality, reliable performance, and great value - all in one.`,
  ]
  const closers = [
    `Order ${productName} today and see the difference!`,
    `Join thousands of happy customers who trust ${productName}.`,
    `Get your ${productName} now - satisfaction guaranteed!`,
  ]

  const description = `${pick(intros)} ${pick(bodies)} ${pick(closers)}`

  // Features
  const fList = features ? features.split(',').map(f => f.trim()).filter(Boolean) : []
  const featuresText = fList.length > 0
    ? fList.map(f => `* ${f} - ${pick(['Premium quality', 'Built to last', 'Designed for you', 'Tested and trusted', 'Made with care'])}`).join('\n')
    : `* Premium Quality - Made with care for lasting use\n* Versatile Design - Works perfectly anywhere\n* Easy to Use - Simple for everyone\n* Great Value - Top quality at fair price\n* 100% Satisfaction Guaranteed`

  // Benefits
  const benefitsText = fList.length > 0
    ? fList.map(f => `> ${f} - ${pick(['Makes your life better', 'Gives you peace of mind', 'Delivers great results', 'Saves you time and money'])}`).join('\n')
    : `> Saves you time and effort\n> Peace of mind with quality guarantee\n> Reliable results you can count on\n> Great value that lasts`

  // Meta
  const k = kw.split(',')[0]?.trim() || ''
  const meta = `Shop ${productName} - best ${cat.toLowerCase()}${k ? ' for ' + k : ''}. ${fList.slice(0, 2).join(', ') || 'Quality guaranteed'}`.substring(0, 160)

  // Tags
  const kList = kw.split(',').map(k => k.trim()).filter(Boolean)
  const tags = [...new Set([productName, cat, ...kList, 'shop', 'buy', 'ecommerce'])]
    .filter(Boolean).join(', ')

  return {
    headline,
    description,
    features: featuresText,
    benefits: benefitsText,
    metaDescription: meta,
    tags,
    _backend: 'instant (browser)',
  }
}

// Word suggestions
export const SUGGESTIONS = {
  category: [
    'Clothing', 'Electronics', 'Home & Kitchen', 'Beauty', 'Sports',
    'Books', 'Toys', 'Jewelry', 'Shoes', 'Furniture', 'Health',
    'Automotive', 'Pet Supplies', 'Baby', 'Office', 'Garden', 'Food',
  ],
  features: [
    'High quality', 'Durable', 'Easy to use', 'Waterproof', 'Lightweight',
    'Eco-friendly', 'Organic', 'Wireless', 'Rechargeable', 'Portable',
    'Adjustable', 'Foldable', 'Machine washable', 'Handmade', 'Premium',
  ],
  keywords: [
    'best quality', 'premium', 'affordable', 'durable', 'trending',
    'top rated', 'best seller', 'new arrival', 'gift idea',
  ],
}
