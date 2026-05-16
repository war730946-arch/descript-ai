import Head from 'next/head'
import Header from '../components/Header'
import PricingSection from '../components/PricingSection'
import Footer from '../components/Footer'

export default function Pricing() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "PriceSpecification",
    "description": "Pricing plans for DescriptAI - AI Product Description Generator",
  }

  return (
    <>
      <Head>
        <title>Pricing - DescriptAI | AI Product Description Generator</title>
        <meta name="description" content="Start free, upgrade when you need more. Pro plan at $9.99/month for 100 generations. Business plan at $29.99/month for unlimited access." />
        <link rel="canonical" href="https://descriptai.com/pricing" />
        <meta property="og:title" content="Pricing - DescriptAI" />
        <meta property="og:description" content="Start free, upgrade when you need more. Pro plan at $9.99/month." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <Header />
      <main>
        <div className="pt-16 pb-8 bg-gradient-to-br from-primary-50 via-white to-primary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Choose Your Plan
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start generating professional product descriptions for free. No credit card required.
            </p>
          </div>
        </div>
        <PricingSection />
      </main>
      <Footer />
    </>
  )
}
