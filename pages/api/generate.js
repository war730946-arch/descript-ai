import { generateDescription } from '../../lib/ai'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { productName, category, features, tone, keywords, language } = req.body

  if (!productName) {
    return res.status(400).json({ error: 'Product name is required' })
  }

  try {
    const result = await generateDescription({
      productName,
      category,
      features,
      tone,
      keywords,
      language,
    })

    return res.status(200).json(result)
  } catch (error) {
    console.error('Generation error:', error)
    return res.status(500).json({
      error: 'Failed to generate description. Please try again.',
    })
  }
}
