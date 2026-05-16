// Stripe is OPTIONAL - app works 100% without it
// Payment features are disabled by default (free plan only)

export const PLANS = {
  free: {
    name: 'Free',
    price: 0,
    popular: false,
    features: [
      'Unlimited product descriptions',
      'All templates',
      'All languages',
      'Word suggestions',
      'Profit calculator',
      'No signup needed',
    ],
  },
  pro: {
    name: 'Pro',
    price: 9.99,
    popular: true,
    comingSoon: true,
    features: [
      'Everything in Free',
      'Priority support',
      'Bulk CSV upload',
      'Export to JSON/CSV',
      'API access',
      'Analytics dashboard',
    ],
  },
  business: {
    name: 'Business',
    price: 29.99,
    popular: false,
    comingSoon: true,
    features: [
      'Everything in Pro',
      'Team accounts (5 users)',
      'White-label exports',
      'Dedicated support',
      'Custom integrations',
      'SLA guarantee',
    ],
  },
}

// Lazy Stripe - only initialized when a valid API key is present
let stripeInstance = null

export async function getStripe() {
  if (stripeInstance) return stripeInstance

  const key = process.env.STRIPE_SECRET_KEY
  if (!key || key.startsWith('sk_test_your') || key.startsWith('sk_live_your')) {
    return null // Stripe not configured
  }

  try {
    const Stripe = (await import('stripe')).default
    stripeInstance = new Stripe(key, { apiVersion: '2025-02-24.acacia' })
    return stripeInstance
  } catch {
    return null
  }
}

export async function createCheckoutSession(priceId, successUrl, cancelUrl) {
  const stripe = await getStripe()
  if (!stripe) {
    return { error: 'Payment not configured. Coming soon!' }
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl || 'https://descriptai.com/generate?success=true',
      cancel_url: cancelUrl || 'https://descriptai.com/pricing?canceled=true',
    })
    return { url: session.url }
  } catch (error) {
    return { error: error.message }
  }
}
