import { useState, useMemo, useRef, useEffect } from 'react'
import Head from 'next/head'
import Header from '../components/Header'
import AdSlot from '../components/AdSlot'
import Footer from '../components/Footer'
import { generateClientSide, SUGGESTIONS } from '../lib/client-ai'

function SuggestionBox({ field, value, onSelect }) {
  const suggestions = useMemo(() => {
    if (!value || value.length < 1) return []
    const v = value.toLowerCase()
    const all = SUGGESTIONS[field] || []
    return all.filter(s => s.toLowerCase().includes(v) && s.toLowerCase() !== v).slice(0, 6)
  }, [field, value])

  if (suggestions.length === 0) return null

  return (
    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
      {suggestions.map((s, i) => (
        <button
          key={i}
          type="button"
          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
          onClick={() => onSelect(s)}
        >
          {s}
        </button>
      ))}
    </div>
  )
}

function SuggestionChips({ field, onSelect }) {
  const chips = (SUGGESTIONS[field] || []).slice(0, 8)
  return (
    <div className="flex flex-wrap gap-1.5 mt-1.5">
      {chips.map((chip, i) => (
        <button
          key={i}
          type="button"
          className="px-2.5 py-1 bg-gray-100 hover:bg-primary-100 text-gray-600 hover:text-primary-700 text-xs rounded-full transition-colors border border-gray-200"
          onClick={() => onSelect(chip)}
        >
          + {chip}
        </button>
      ))}
    </div>
  )
}

function InputField({ label, name, value, onChange, placeholder, type = 'text', rows, helpText }) {
  const [showSuggestions, setShowSuggestions] = useState(false)
  const Tag = type === 'textarea' ? 'textarea' : 'input'

  const handleSuggestionSelect = (val) => {
    const newVal = name === 'features' || name === 'keywords'
      ? (value ? value + ', ' + val : val)
      : val
    onChange({ target: { name, value: newVal } })
    setShowSuggestions(false)
  }

  const handleChipClick = (chip) => {
    const newVal = name === 'features' || name === 'keywords'
      ? (value ? value + ', ' + chip.toLowerCase() : chip.toLowerCase())
      : chip
    onChange({ target: { name, value: newVal } })
  }

  const suggestionField = name === 'features' ? 'features' : name === 'keywords' ? 'keywords' : name === 'category' ? 'category' : name === 'productName' ? 'productName' : null

  const lastWord = value.split(/[,\s]+/).filter(Boolean).slice(-1)[0] || ''

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {name === 'productName' && <span className="text-red-500">*</span>}
      </label>
      <Tag
        type={type}
        name={name}
        value={value}
        onChange={(e) => { onChange(e); setShowSuggestions(true) }}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
        required={name === 'productName'}
        rows={rows}
        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
        placeholder={placeholder}
      />
      {showSuggestions && suggestionField && (
        <SuggestionBox field={suggestionField} value={lastWord} onSelect={handleSuggestionSelect} />
      )}
      {helpText && <p className="text-xs text-gray-400 mt-1">{helpText}</p>}
      {suggestionField && <SuggestionChips field={suggestionField} onSelect={handleChipClick} />}
    </div>
  )
}

export default function Generate() {
  const [form, setForm] = useState({
    productName: '', category: '', features: '', tone: 'Professional', keywords: '', language: 'English',
  })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState('')
  const resultRef = useRef(null)

  useEffect(() => { if (result && resultRef.current) resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, [result])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError(''); setResult(null)

    // Try server API first (faster with Ollama/OpenAI), fallback to instant client-side
    try {
      const res = await fetch('/api/generate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      })
      if (res.ok) {
        const data = await res.json()
        setResult(data)
        saveHistory(data)
        setLoading(false)
        return
      }
    } catch {}

    // Instant client-side generation (always works, no server needed)
    const data = generateClientSide(form)
    // Simulate a tiny delay so the loading state is visible
    await new Promise(r => setTimeout(r, 500))
    setResult(data)
    saveHistory(data)
    setLoading(false)
  }

  const saveHistory = (data) => {
    try {
      const history = JSON.parse(localStorage.getItem('desc_history') || '[]')
      history.push({ product: form.productName, headline: data.headline, timestamp: Date.now() })
      localStorage.setItem('desc_history', JSON.stringify(history.slice(-500)))
    } catch {}
  }

  const copyText = async (text, label) => {
    try { await navigator.clipboard.writeText(text); setCopied(label); setTimeout(() => setCopied(''), 2000) } catch {}
  }

  const copyAll = () => {
    if (!result) return
    const t = `HEADLINE: ${result.headline}\n\nDESCRIPTION:\n${result.description}\n\nFEATURES:\n${result.features}\n\nBENEFITS:\n${result.benefits}\n\nSEO META: ${result.metaDescription}\n\nTAGS: ${result.tags}`
    copyText(t, 'all')
  }

  const Section = ({ title, content }) => content ? (
    <div className="border-b border-gray-100 pb-4 mb-4 last:border-0 last:pb-0 last:mb-0">
      <div className="flex items-center justify-between mb-1.5">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</h3>
        {content.length > 50 && (
          <button onClick={() => copyText(content, title)} className="text-xs text-primary-600 hover:text-primary-700 font-medium">
            {copied === title ? 'Copied!' : 'Copy'}
          </button>
        )}
      </div>
      <p className="text-gray-800 whitespace-pre-line leading-relaxed">{content}</p>
    </div>
  ) : null

  return (
    <>
      <Head>
        <title>AI Product Description Generator - Free Tool | DescriptAI</title>
        <meta name="description" content="Generate SEO-optimized product descriptions for free. AI-powered tool for Amazon, Etsy, Shopify sellers." />
      </Head>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">AI Product Description Generator</h1>
            <p className="text-gray-600 max-w-xl mx-auto">Enter your product details below. Get a professional, SEO-ready description instantly. <strong>Free - no signup needed!</strong></p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* FORM */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-5">
                <InputField label="Product Name" name="productName" value={form.productName} onChange={handleChange} placeholder="e.g. Organic Cotton T-Shirt, Wireless Headphones" />
                <InputField label="Category" name="category" value={form.category} onChange={handleChange} placeholder="e.g. Clothing, Electronics, Home & Kitchen" />
                <InputField label="Key Features" name="features" value={form.features} onChange={handleChange} placeholder="e.g. Waterproof, Lightweight, Durable" type="textarea" rows={2} helpText="Separate with commas" />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
                    <select name="tone" value={form.tone} onChange={handleChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none">
                      <option>Professional</option><option>Friendly</option><option>Luxury</option><option>Bold</option><option>Minimalist</option><option>Storytelling</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                    <select name="language" value={form.language} onChange={handleChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none">
                      <option>English</option><option>Spanish</option><option>French</option><option>German</option>
                      <option>Italian</option><option>Portuguese</option><option>Dutch</option><option>Japanese</option>
                      <option>Chinese</option><option>Hindi</option><option>Arabic</option><option>Turkish</option>
                    </select>
                  </div>
                </div>
                <InputField label="Target Keywords" name="keywords" value={form.keywords} onChange={handleChange} placeholder="e.g. organic, sustainable, eco-friendly" helpText="Separate with commas" />
                <button type="submit" disabled={loading} className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed text-base">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                      Generating...
                    </span>
                  ) : 'Generate Description'}
                </button>
              </form>
              {error && <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>}
            </div>

            {/* RESULT */}
            <div ref={resultRef} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Generated Description</h2>

              {!result && !loading && (
                <div className="text-center py-16 text-gray-400">
                  <svg className="w-16 h-16 mx-auto mb-4 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <p>Fill in the form and click Generate</p>
                </div>
              )}

              {loading && (
                <div className="text-center py-16">
                  <svg className="animate-spin h-12 w-12 mx-auto text-primary-600 mb-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  <p className="text-gray-500">Creating your perfect product description...</p>
                </div>
              )}

              {result && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs text-gray-400">Powered by {result._backend}</span>
                    <button onClick={copyAll} className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                      {copied === 'all' ? 'All Copied!' : 'Copy All'}
                    </button>
                  </div>
                  <Section title="HEADLINE" content={result.headline} />
                  <Section title="DESCRIPTION" content={result.description} />
                  <Section title="FEATURES" content={result.features} />
                  <Section title="BENEFITS" content={result.benefits} />
                  <Section title="SEO META DESCRIPTION" content={result.metaDescription} />
                  {result.tags && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">TAGS</h3>
                        <button onClick={() => copyText(result.tags, 'tags')} className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                          {copied === 'tags' ? 'Copied!' : 'Copy'}
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {result.tags.split(',').map((t, i) => (
                          <span key={i} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">{t.trim()}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <AdSlot format="banner" className="max-w-4xl mx-auto mt-8" />

          {/* Quick category chips */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500 mb-3">Popular categories:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['Clothing', 'Electronics', 'Home & Kitchen', 'Beauty', 'Sports', 'Jewelry', 'Shoes', 'Furniture'].map((c, i) => (
                <button key={i} onClick={() => { setForm(f => ({ ...f, category: c })); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-600 hover:border-primary-300 hover:text-primary-700 hover:bg-primary-50 transition-colors shadow-sm">
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
