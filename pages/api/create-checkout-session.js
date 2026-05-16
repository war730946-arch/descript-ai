import { createCheckoutSession } from '../../lib/stripe'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { priceId, successUrl, cancelUrl } = req.body

  if (!priceId) {
    return res.status(400).json({ error: 'Price ID is required' })
  }

  const result = await createCheckoutSession(priceId, successUrl, cancelUrl)

  if (result.error) {
    return res.status(200).json({ comingSoon: true, message: result.error })
  }

  return res.status(200).json(result)
}
