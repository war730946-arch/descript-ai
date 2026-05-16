import Head from 'next/head'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

const posts = [
  {
    slug: 'how-to-write-seo-product-descriptions',
    title: 'How to Write SEO-Optimized Product Descriptions That Rank in 2026',
    excerpt: 'Learn the proven framework for writing product descriptions that rank high on Google and convert browsers into buyers.',
    date: '2026-01-15',
    readTime: '8 min read',
    category: 'SEO',
  },
  {
    slug: 'best-amazon-product-description-examples',
    title: '10 Best Amazon Product Description Examples That Convert',
    excerpt: 'Analyze top-performing Amazon listings and learn what makes their product descriptions so effective at driving sales.',
    date: '2026-01-10',
    readTime: '10 min read',
    category: 'Amazon',
  },
  {
    slug: 'ai-for-ecommerce-ultimate-guide-2026',
    title: 'AI for E-commerce: The Ultimate Guide for 2026',
    excerpt: 'Discover how AI is transforming e-commerce. From product descriptions to customer service, learn every application.',
    date: '2026-01-05',
    readTime: '15 min read',
    category: 'AI',
  },
  {
    slug: 'etsy-seo-tips-sellers',
    title: 'Etsy SEO Tips: How to Rank Your Products on Page 1',
    excerpt: 'Master Etsy SEO with these proven strategies. Learn about tags, titles, descriptions, and listing optimization.',
    date: '2025-12-28',
    readTime: '7 min read',
    category: 'Etsy',
  },
  {
    slug: 'shopify-product-description-optimization',
    title: 'Shopify Product Description Optimization Guide',
    excerpt: 'Optimize your Shopify product pages for higher conversions. Includes templates, examples, and AI tools.',
    date: '2025-12-20',
    readTime: '9 min read',
    category: 'Shopify',
  },
]

export default function Blog() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "DescriptAI Blog",
    "description": "E-commerce SEO tips, product description guides, and AI tools for sellers.",
  }

  return (
    <>
      <Head>
        <title>E-commerce Blog - Product Description Tips & AI Guides | DescriptAI</title>
        <meta name="description" content="Learn how to write SEO-optimized product descriptions, master e-commerce SEO, and leverage AI tools to grow your online store." />
        <link rel="canonical" href="https://descriptai.com/blog" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>

      <Header />
      <main className="min-h-screen py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">E-commerce Blog</h1>
            <p className="text-lg text-gray-600">Tips, guides, and strategies to grow your online store</p>
          </div>

          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post.slug} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                  <span className="px-2.5 py-0.5 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary-600 transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="text-primary-600 font-medium hover:text-primary-700 text-sm">
                  Read More →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
