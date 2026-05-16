import { useState } from 'react'
import Head from 'next/head'
import Header from '../components/Header'
import AdSlot from '../components/AdSlot'
import Footer from '../components/Footer'

export default function Calculator() {
  const [form, setForm] = useState({
    sellingPrice: '', productCost: '', shippingCost: '',
    platformFee: '', advertisingCost: '', otherCost: '',
  })
  const [result, setResult] = useState(null)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const calculate = (e) => {
    e.preventDefault()
    const sp = parseFloat(form.sellingPrice) || 0
    const pc = parseFloat(form.productCost) || 0
    const sc = parseFloat(form.shippingCost) || 0
    const pf = parseFloat(form.platformFee) || 0
    const ac = parseFloat(form.advertisingCost) || 0
    const oc = parseFloat(form.otherCost) || 0

    const totalCost = pc + sc + pf + ac + oc
    const profit = sp - totalCost
    const margin = sp > 0 ? (profit / sp) * 100 : 0
    const breakEven = sp > 0 ? (totalCost / sp) * 100 : 0
    const roi = totalCost > 0 ? (profit / totalCost) * 100 : 0
    const recommendedPrice = totalCost * 2.5 // 60% margin target

    setResult({
      sellingPrice: sp, totalCost, profit, margin, breakEven, roi, recommendedPrice,
      isProfitable: margin >= 20,
      isGreat: margin >= 50,
    })
  }

  const clearForm = () => {
    setForm({ sellingPrice: '', productCost: '', shippingCost: '', platformFee: '', advertisingCost: '', otherCost: '' })
    setResult(null)
  }

  const presetFees = (platform) => {
    const presets = {
      amazon: { platformFee: '15', shippingCost: '5' },
      etsy: { platformFee: '6.5', shippingCost: '4' },
      shopify: { platformFee: '2.9', shippingCost: '5' },
      ebay: { platformFee: '13.25', shippingCost: '5' },
    }
    const p = presets[platform]
    if (p) setForm(f => ({ ...f, platformFee: p.platformFee, shippingCost: p.shippingCost }))
  }

  const formatCurrency = (n) => {
    return '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  }

  return (
    <>
      <Head>
        <title>E-commerce Profit Margin Calculator - Free Tool | DescriptAI</title>
        <meta name="description" content="Calculate your e-commerce profit margins for Amazon, Etsy, Shopify, and eBay. Free profit calculator for online sellers." />
      </Head>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">E-commerce Profit Margin Calculator</h1>
            <p className="text-gray-600 max-w-xl mx-auto">Know your true profit before you sell. Calculate fees, costs, and margins for any product.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Enter Your Costs</h2>
                <button onClick={clearForm} className="text-xs text-gray-400 hover:text-gray-600">Clear All</button>
              </div>

              {/* Platform presets */}
              <div className="mb-5">
                <p className="text-xs text-gray-500 mb-2">Quick fill platform fees:</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'amazon', label: 'Amazon' },
                    { key: 'etsy', label: 'Etsy' },
                    { key: 'shopify', label: 'Shopify' },
                    { key: 'ebay', label: 'eBay' },
                  ].map(p => (
                    <button key={p.key} onClick={() => presetFees(p.key)}
                      className="px-3 py-1.5 text-xs font-medium bg-gray-100 hover:bg-primary-100 text-gray-600 hover:text-primary-700 rounded-full transition-colors border border-gray-200">
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={calculate} className="space-y-4">
                {[
                  { label: 'Selling Price', name: 'sellingPrice', placeholder: 'e.g. 49.99', icon: '💰' },
                  { label: 'Product Cost', name: 'productCost', placeholder: 'e.g. 15.00', icon: '📦' },
                  { label: 'Shipping Cost', name: 'shippingCost', placeholder: 'e.g. 5.00', icon: '🚚' },
                  { label: 'Platform Fee (%)', name: 'platformFee', placeholder: 'e.g. 15', icon: '📊' },
                  { label: 'Advertising Cost', name: 'advertisingCost', placeholder: 'e.g. 3.00', icon: '📢' },
                  { label: 'Other Costs', name: 'otherCost', placeholder: 'e.g. 2.00', icon: '📋' },
                ].map(f => (
                  <div key={f.name}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <span className="mr-1">{f.icon}</span> {f.label}
                    </label>
                    <div className="relative">
                      <input
                        type="number" step="0.01" min="0" name={f.name}
                        value={form[f.name]} onChange={handleChange}
                        placeholder={f.placeholder}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors"
                      />
                    </div>
                  </div>
                ))}

                <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg shadow-green-200 text-base">
                  Calculate Profit
                </button>
              </form>
            </div>

            {/* Results */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Profit Analysis</h2>

              {!result ? (
                <div className="text-center py-16 text-gray-400">
                  <span className="text-5xl mb-4 block">📊</span>
                  <p>Enter your numbers and click Calculate</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Main profit card */}
                  <div className={`p-5 rounded-xl border-2 text-center ${result.isGreat ? 'border-green-300 bg-green-50' : result.isProfitable ? 'border-yellow-300 bg-yellow-50' : 'border-red-300 bg-red-50'}`}>
                    <p className="text-sm text-gray-500 mb-1">Profit Per Sale</p>
                    <p className={`text-4xl font-bold ${result.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {result.profit >= 0 ? '+' : ''}{formatCurrency(result.profit)}
                    </p>
                    <p className={`text-lg font-semibold mt-1 ${result.isGreat ? 'text-green-600' : result.isProfitable ? 'text-yellow-600' : 'text-red-600'}`}>
                      {result.margin.toFixed(1)}% Margin
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      {result.isGreat ? 'Excellent margin! 🔥' : result.isProfitable ? 'Good margin. Try to optimize costs.' : 'Low margin. Consider raising price or reducing costs.'}
                    </p>
                  </div>

                  {/* Stats grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Selling Price', value: formatCurrency(result.sellingPrice), color: 'text-gray-900' },
                      { label: 'Total Cost', value: formatCurrency(result.totalCost), color: 'text-red-600' },
                      { label: 'Profit Margin', value: result.margin.toFixed(1) + '%', color: result.margin >= 20 ? 'text-green-600' : 'text-red-600' },
                      { label: 'ROI', value: result.roi.toFixed(1) + '%', color: 'text-blue-600' },
                      { label: 'Cost % of Price', value: result.breakEven.toFixed(1) + '%', color: 'text-orange-600' },
                      { label: 'Break Even', value: formatCurrency(result.totalCost), color: 'text-purple-600' },
                    ].map((s, i) => (
                      <div key={i} className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                        <p className="text-xs text-gray-500">{s.label}</p>
                        <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Recommended price */}
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">💡</span>
                      <div>
                        <p className="font-semibold text-blue-900 text-sm">Recommended Selling Price</p>
                        <p className="text-2xl font-bold text-blue-700">{formatCurrency(result.recommendedPrice)}</p>
                        <p className="text-xs text-blue-600 mt-1">For ~60% margin. Adjust based on market rates.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <AdSlot format="banner" className="max-w-4xl mx-auto mt-8" />

          {/* Tips */}
          <div className="mt-6 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">💡 Tips for Better Margins</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="font-medium text-green-800 mb-1">Source Smart</p>
                <p>Buy in bulk or find local suppliers to reduce product cost by 10-30%.</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="font-medium text-blue-800 mb-1">Bundle Products</p>
                <p>Create product bundles to increase average order value and shipping efficiency.</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="font-medium text-purple-800 mb-1">Optimize Listings</p>
                <p>Use our AI generator to write SEO-optimized descriptions that attract more buyers.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
