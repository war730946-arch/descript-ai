import { useState } from 'react'
import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

const checklistItems = [
  { id: 'title', category: 'Title', label: 'Primary keyword in first 60 chars', tip: 'Put your main keyword at the start of the title' },
  { id: 'title2', category: 'Title', label: 'Title under 150 characters', tip: 'Amazon/Google cut off longer titles' },
  { id: 'title3', category: 'Title', label: 'Brand name included', tip: 'Builds trust and brand recognition' },
  { id: 'desc1', category: 'Description', label: 'First 100 chars hook the reader', tip: 'Most important part - lead with benefit' },
  { id: 'desc2', category: 'Description', label: 'Benefits before features', tip: 'Customers buy benefits, not features' },
  { id: 'desc3', category: 'Description', label: 'Primary keyword used 2-3 times', tip: 'Natural placement, no keyword stuffing' },
  { id: 'desc4', category: 'Description', label: 'At least 150 words of unique content', tip: 'Google prefers detailed descriptions' },
  { id: 'desc5', category: 'Description', label: 'Solve a problem in the opening', tip: 'Address the customer pain point' },
  { id: 'format1', category: 'Formatting', label: 'Bullet points for key features', tip: 'Scannable format improves conversion' },
  { id: 'format2', category: 'Formatting', label: 'Short paragraphs (2-3 sentences)', tip: 'Mobile shoppers need easy reading' },
  { id: 'format3', category: 'Formatting', label: 'Bold key selling points', tip: 'Draws eye to most important info' },
  { id: 'seo1', category: 'SEO', label: 'Meta description under 160 chars', tip: 'Use our generator to create one automatically' },
  { id: 'seo2', category: 'SEO', label: 'Alt text on all product images', tip: 'Include keywords in image alt text' },
  { id: 'seo3', category: 'SEO', label: 'Product schema markup added', tip: 'Helps Google show rich snippets' },
  { id: 'seo4', category: 'SEO', label: 'URL slug is keyword-rich', tip: 'Use product name, not random numbers' },
  { id: 'trust1', category: 'Trust', label: 'Social proof included', tip: 'Reviews, ratings, or testimonials' },
  { id: 'trust2', category: 'Trust', label: 'Guarantee/warranty mentioned', tip: 'Reduces purchase anxiety' },
  { id: 'trust3', category: 'Trust', label: 'Shipping & return policy clear', tip: '60% check return policy before buying' },
  { id: 'conv1', category: 'Conversion', label: 'Clear call-to-action', tip: 'Tell them exactly what to do next' },
  { id: 'conv2', category: 'Conversion', label: 'Mobile-optimized formatting', tip: '70%+ of shopping is on mobile' },
  { id: 'conv3', category: 'Conversion', label: 'Price visible and competitive', tip: 'Don\'t hide the price' },
  { id: 'conv4', category: 'Conversion', label: 'Sizes/options clearly listed', tip: 'Reduce confusion and returns' },
]

const categories = ['Title', 'Description', 'Formatting', 'SEO', 'Trust', 'Conversion']

export default function SEOChecklist() {
  const [checked, setChecked] = useState({})
  const [activeCategory, setActiveCategory] = useState('All')

  const toggle = (id) => setChecked(p => ({ ...p, [id]: !p[id] }))

  const filtered = activeCategory === 'All'
    ? checklistItems
    : checklistItems.filter(i => i.category === activeCategory)

  const total = checklistItems.length
  const done = Object.values(checked).filter(Boolean).length
  const percent = total > 0 ? Math.round((done / total) * 100) : 0

  const resetAll = () => setChecked({})

  const getScoreColor = () => {
    if (percent >= 80) return 'text-green-600'
    if (percent >= 50) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBg = () => {
    if (percent >= 80) return 'bg-green-50 border-green-300'
    if (percent >= 50) return 'bg-yellow-50 border-yellow-300'
    return 'bg-red-50 border-red-300'
  }

  return (
    <>
      <Head>
        <title>Product Listing SEO Checklist - Free Tool | DescriptAI</title>
        <meta name="description" content="Complete SEO checklist for e-commerce product listings. Optimize for Amazon, Etsy, Shopify, and Google search." />
      </Head>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Product Listing SEO Checklist</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">Check off each item to make sure your product listing is fully optimized for search engines and conversions.</p>
          </div>

          {/* Score card */}
          <div className={`mb-8 p-6 rounded-xl border-2 text-center ${getScoreBg()}`}>
            <p className="text-sm text-gray-500 mb-1">Your Listing Optimization Score</p>
            <p className={`text-5xl font-bold ${getScoreColor()}`}>{percent}%</p>
            <p className="text-sm text-gray-500 mt-1">{done} of {total} items complete</p>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-3 max-w-md mx-auto">
              <div className={`h-2.5 rounded-full transition-all duration-500 ${
                percent >= 80 ? 'bg-green-500' : percent >= 50 ? 'bg-yellow-500' : 'bg-red-500'
              }`} style={{ width: `${percent}%` }}></div>
            </div>
            {done > 0 && (
              <button onClick={resetAll} className="mt-3 text-xs text-gray-400 hover:text-gray-600 underline">Reset All</button>
            )}
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['All', ...categories].map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300'
                }`}>
                {cat}
              </button>
            ))}
          </div>

          {/* Checklist */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100">
            {filtered.map((item) => (
              <label key={item.id} className={`flex items-start gap-3 p-4 hover:bg-gray-50 cursor-pointer transition-colors ${checked[item.id] ? 'bg-green-50/30' : ''}`}>
                <input type="checkbox" checked={!!checked[item.id]} onChange={() => toggle(item.id)}
                  className="mt-0.5 w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      item.category === 'Title' ? 'bg-purple-100 text-purple-700' :
                      item.category === 'Description' ? 'bg-blue-100 text-blue-700' :
                      item.category === 'Formatting' ? 'bg-orange-100 text-orange-700' :
                      item.category === 'SEO' ? 'bg-green-100 text-green-700' :
                      item.category === 'Trust' ? 'bg-pink-100 text-pink-700' :
                      'bg-cyan-100 text-cyan-700'
                    }`}>{item.category}</span>
                    {checked[item.id] && <span className="text-green-500 text-xs">✓ Done</span>}
                  </div>
                  <p className={`text-sm ${checked[item.id] ? 'text-gray-500 line-through' : 'text-gray-800'}`}>{item.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">💡 {item.tip}</p>
                </div>
              </label>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <span className="text-4xl block mb-2">📋</span>
              <p>No items in this category</p>
            </div>
          )}

          {/* CTA */}
          <div className="mt-8 bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-8 text-center text-white">
            <h3 className="text-xl font-bold mb-2">Need a perfect product description?</h3>
            <p className="text-primary-100 mb-4">Use our AI generator to create SEO-optimized descriptions in seconds.</p>
            <a href="/generate" className="inline-block px-6 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors shadow-lg">
              Generate Description Now
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
