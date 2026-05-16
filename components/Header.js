import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <span className="text-xl font-bold text-gray-900">DescriptAI</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-600 hover:text-primary-600 transition-colors text-sm">Home</Link>
            <Link href="/generate" className="text-gray-600 hover:text-primary-600 transition-colors text-sm">Generator</Link>
            <Link href="/calculator" className="text-gray-600 hover:text-primary-600 transition-colors text-sm">Calculator</Link>
            <Link href="/seo-checklist" className="text-gray-600 hover:text-primary-600 transition-colors text-sm">SEO Checklist</Link>
            <Link href="/pricing" className="text-gray-600 hover:text-primary-600 transition-colors text-sm">Pricing</Link>
            <Link href="/generate" className="btn-primary text-xs px-4 py-2">Try Free</Link>
          </nav>

          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block px-3 py-2 text-gray-600 hover:text-primary-600">Home</Link>
            <Link href="/generate" className="block px-3 py-2 text-gray-600 hover:text-primary-600">Generator</Link>
            <Link href="/calculator" className="block px-3 py-2 text-gray-600 hover:text-primary-600">Calculator</Link>
            <Link href="/seo-checklist" className="block px-3 py-2 text-gray-600 hover:text-primary-600">SEO Checklist</Link>
            <Link href="/pricing" className="block px-3 py-2 text-gray-600 hover:text-primary-600">Pricing</Link>
            <Link href="/generate" className="block px-3 py-2 text-primary-600 font-semibold">Try Free</Link>
          </div>
        )}
      </div>
    </header>
  )
}
