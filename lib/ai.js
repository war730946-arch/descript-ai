// AI Service - Works 100% FREE, no API key needed!
// Backends: Templates (always) -> HuggingFace -> Ollama -> OpenAI

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)] }

function makeHeadline(name, cat, kw) {
  const kwS = kw ? kw.split(',')[0].trim() : ''
  const templates = [
    `${name} - ${pick(['Premium', 'The Ultimate', 'Best', 'Top Quality', 'Professional'])} ${cat || 'Product'}`,
    `${pick(['Discover', 'Shop', 'Buy'])} ${name} | ${pick(['Best', 'Premium', 'Quality'])} ${cat || 'Online'}`,
    `${name}: ${pick(['Quality You Can Trust', 'Built to Last', 'Perfect for You', 'The Smart Choice'])}`,
    `${pick(['Upgrade Your', 'Transform Your', 'Elevate Your'])} ${pick(['Life', 'Style', 'Business', 'Routine'])} with ${name}`,
  ]
  return eval('`' + pick(templates) + '`')
}

function makeDescription(name, cat) {
  const intros = [
    `Looking for the best ${cat || 'product'}? Meet ${name}.`,
    `Welcome to a better experience with ${name}.`,
    `Whether you are a pro or just starting, ${name} is built for you.`
  ]
  const bodies = [
    `Made with care and attention to detail, this ${cat || 'product'} combines quality with value. Every feature is designed to make your life easier and better.`,
    `What makes ${name} special is our focus on quality. We use the best materials and latest methods to create a product that performs and lasts.`,
    `From the moment you use ${name}, you will feel the difference. Quality design, reliable performance, and great value - all in one package.`
  ]
  const closers = [
    `Join happy customers who love ${name}. Order today!`,
    `Try ${name} risk-free. Your satisfaction is 100% guaranteed.`,
    `Get ${name} now and see the difference quality makes!`
  ]
  return `${pick(intros)} ${pick(bodies)} ${pick(closers)}`
}

function makeFeatures(features) {
  const fList = features ? features.split(',').map(f => f.trim()).filter(Boolean) : []
  if (fList.length === 0) {
    return `* Premium Quality - Made with care for lasting use
* Versatile Design - Works in any setting
* Easy to Use - Simple for anyone
* Great Value - Quality at a fair price
* Satisfaction Guaranteed - Love it or return it`
  }
  return fList.map((f, i) => {
    const desc = pick([
      'Designed for great results', 'Made for reliability', 'Crafted for you',
      'Built to last', 'Tested for quality', 'Made with care'
    ])
    return `* ${f} - ${desc}`
  }).join('\n')
}

function makeBenefits(name, cat, features) {
  const fList = features ? features.split(',').map(f => f.trim()).filter(Boolean) : []
  if (fList.length > 0) {
    return fList.map(f => {
      const fLow = f.toLowerCase()
      if (fLow.includes('organic') || fLow.includes('eco') || fLow.includes('green'))
        return `> ${f} - Good for you and good for the planet.`
      if (fLow.includes('waterproof') || fLow.includes('weather'))
        return `> ${f} - Use it anywhere, worry-free.`
      if (fLow.includes('warranty') || fLow.includes('guarantee'))
        return `> ${f} - Buy with confidence and peace of mind.`
      if (fLow.includes('battery') || fLow.includes('wireless') || fLow.includes('portable'))
        return `> ${f} - Take it anywhere, use it anytime.`
      if (fLow.includes('cotton') || fLow.includes('soft') || fLow.includes('comfort'))
        return `> ${f} - Feel the difference in comfort.`
      return `> ${f} - Made to improve your experience.`
    }).join('\n')
  }
  return `> Saves you time and effort
> Gives you peace of mind with quality guarantee
> Delivers results you can count on
> Great value that lasts`
}

function makeMeta(name, cat, kw, features) {
  const k = kw ? kw.split(',')[0].trim() : ''
  const base = `${pick(['Shop', 'Discover', 'Buy', 'Get'])} ${name} - ${pick(['best', 'premium', 'quality', 'top'])} ${cat || 'product'}${k ? ` for ${k}` : ''}.`
  const extra = features ? features.split(',').slice(0, 2).join(', ') : 'Quality guaranteed'
  return `${base} ${extra}`.substring(0, 160)
}

function makeTags(name, cat, kw) {
  const kList = kw ? kw.split(',').map(k => k.trim()).filter(Boolean) : []
  const tags = [name, cat, ...kList, 'shop', 'buy', 'ecommerce', 'onlineshopping']
  return [...new Set(tags.filter(Boolean))].join(', ')
}

function generateFromTemplate(p) {
  return {
    headline: makeHeadline(p.productName, p.category, p.keywords),
    description: makeDescription(p.productName, p.category),
    features: makeFeatures(p.features),
    benefits: makeBenefits(p.productName, p.category, p.features),
    metaDescription: makeMeta(p.productName, p.category, p.keywords, p.features),
    tags: makeTags(p.productName, p.category, p.keywords),
    _backend: 'template (free)',
  }
}

async function tryHuggingFace(p) {
  try {
    const r = await fetch('https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inputs: `<s>[INST] Write a product description for "${p.productName}". Include headline, features, benefits, meta description. Return JSON only. [/INST]`,
        parameters: { max_new_tokens: 800, temperature: 0.6, return_full_text: false }
      })
    })
    if (!r.ok) return null
    const d = await r.json()
    const t = Array.isArray(d) ? d[0]?.generated_text || '' : d.generated_text || ''
    const j = t.match(/\{[\s\S]*\}/)
    if (j) {
      const parsed = JSON.parse(j[0])
      if (parsed.headline) return { ...parsed, _backend: 'huggingface (free)' }
    }
    return null
  } catch { return null }
}

async function tryOllama(p) {
  try {
    const r = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama3.2:3b',
        prompt: `Write a product description for "${p.productName}". Return JSON with headline, description, features, benefits, metaDescription, tags.`,
        stream: false,
        options: { temperature: 0.7, max_tokens: 1000 }
      })
    })
    if (!r.ok) return null
    const d = await r.json()
    const j = (d.response || '').match(/\{[\s\S]*\}/)
    if (j) { const parsed = JSON.parse(j[0]); if (parsed.headline) return { ...parsed, _backend: 'ollama (local)' } }
    return null
  } catch { return null }
}

async function tryOpenAI(p) {
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.startsWith('sk-your')) return null
  try {
    const { default: OpenAI } = await import('openai')
    const o = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    const c = await o.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are an e-commerce copywriter. Return valid JSON with: headline, description, features, benefits, metaDescription, tags.' },
        { role: 'user', content: `Product: ${p.productName}\nCategory: ${p.category || ''}\nFeatures: ${p.features || ''}\nTone: ${p.tone || 'Professional'}\nKeywords: ${p.keywords || ''}` }
      ],
      temperature: 0.7, max_tokens: 1500,
    })
    const content = c.choices[0]?.message?.content
    if (!content) return null
    return { ...JSON.parse(content), _backend: 'openai (gpt-4o)' }
  } catch { return null }
}

export async function generateDescription(params) {
  for (const fn of [tryOpenAI, tryHuggingFace, tryOllama]) {
    try { const r = await fn(params); if (r) return r } catch { }
  }
  return generateFromTemplate(params)
}

// Word suggestions for autocomplete
export const SUGGESTIONS = {
  category: [
    'Clothing', 'Electronics', 'Home & Kitchen', 'Beauty', 'Sports',
    'Books', 'Toys', 'Jewelry', 'Shoes', 'Furniture', 'Health',
    'Automotive', 'Pet Supplies', 'Baby', 'Office', 'Garden', 'Food',
    'Art', 'Music', 'Cameras', 'Computers', 'Cell Phones'
  ],
  features: [
    'High quality', 'Durable', 'Easy to use', 'Waterproof', 'Lightweight',
    'Eco-friendly', 'Stainless steel', 'Organic cotton', 'Wireless',
    'Rechargeable', 'Portable', 'Adjustable', 'Foldable', 'UV resistant',
    'Machine washable', 'Handmade', 'Premium finish', 'Anti-slip',
    'BPA free', 'Tear resistant', 'Weatherproof', 'Energy efficient'
  ],
  keywords: [
    'best quality', 'premium', 'affordable', 'durable', 'latest',
    'trending', 'top rated', 'best seller', 'new arrival', 'discount',
    'gift idea', 'must have', 'everyday use', 'professional grade'
  ],
  productName: [
    'Premium', 'Ultra', 'Pro', 'Elite', 'Classic', 'Deluxe',
    'Smart', 'Portable', 'Eco', 'Organic', 'Handmade', 'Luxury'
  ]
}
