import Link from 'next/link'
import { PLANS } from '../lib/stripe'

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading">
          Simple, Transparent Pricing
        </h2>
        <p className="section-subheading">
          Start for free. No credit card needed. Upgrade when you are ready.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {Object.entries(PLANS).map(([key, plan]) => (
            <div key={key} className={`rounded-xl border ${plan.popular ? 'border-primary-300 ring-2 ring-primary-500 relative' : 'border-gray-200'} p-8`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              {plan.comingSoon && (
                <div className="absolute -top-3 right-4 bg-yellow-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Coming Soon
                </div>
              )}

              <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                {plan.price > 0 && <span className="text-gray-500 ml-1">/month</span>}
                {plan.price === 0 && <span className="text-gray-500 ml-2 text-sm">Forever free</span>}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={key === 'free' ? '/generate' : '#'}
                className={`block text-center py-3 rounded-lg font-semibold transition-all duration-200 ${
                  key === 'free'
                    ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-200'
                    : plan.comingSoon
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'border-2 border-gray-300 text-gray-700 hover:border-primary-300 hover:text-primary-600'
                }`}
                onClick={(e) => { if (plan.comingSoon) { e.preventDefault(); alert('Paid plans coming soon! Currently everything is free.') } }}
              >
                {key === 'free' ? 'Start Free - No Signup' : plan.comingSoon ? 'Coming Soon' : 'Subscribe'}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>✨ Currently everything is <strong>100% FREE</strong>. No credit card required.</p>
        </div>
      </div>
    </section>
  )
}
