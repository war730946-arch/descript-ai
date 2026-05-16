import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials'
import PricingSection from '../components/PricingSection'
import AdSlot from '../components/AdSlot'
import Footer from '../components/Footer'

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "DescriptAI - AI Product Description Generator",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "description": "Create SEO-optimized, persuasive product descriptions in seconds with AI. Used by 5,000+ e-commerce sellers on Amazon, Etsy, and Shopify.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  }

  return (
    <>
      <Head>
        <title>DescriptAI - AI Product Description Generator for E-commerce Sellers</title>
        <meta name="description" content="Create SEO-optimized, persuasive product descriptions in seconds with AI. Used by 5,000+ e-commerce sellers. Free plan available. Generate product descriptions for Amazon, Etsy, and Shopify." />
        <meta name="keywords" content="AI product description generator, product description writer, e-commerce AI tool, Amazon product description, Etsy description generator, Shopify product writer, SEO product descriptions" />
        <link rel="canonical" href="https://descriptai.com" />
        <meta property="og:title" content="DescriptAI - AI Product Description Generator" />
        <meta property="og:description" content="Create SEO-optimized product descriptions in seconds. Trusted by 5,000+ sellers." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="DescriptAI - AI Product Description Generator" />
        <meta name="twitter:description" content="Create SEO-optimized product descriptions in seconds. Trusted by 5,000+ sellers." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <Header />
      <main>
        <Hero />
        <Features />
        <AdSlot format="banner" className="max-w-4xl mx-auto my-4" />
        <Testimonials />
        <AdSlot format="banner" className="max-w-4xl mx-auto my-4" />
        <PricingSection />

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Start Writing Better Product Descriptions Today
            </h2>
            <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
              Join 5,000+ sellers who are saving time and increasing sales with AI-powered product descriptions.
            </p>
            <a href="/generate" className="inline-flex items-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors shadow-lg">
              Try It Free - No Credit Card
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
