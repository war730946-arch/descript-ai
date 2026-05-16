import { useState, useEffect } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-500 text-sm font-medium">{title}</span>
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  )
}

export default function AdminDashboard() {
  const router = useRouter()
  const [loggedIn, setLoggedIn] = useState(false)
  const [generations, setGenerations] = useState(0)
  const [history, setHistory] = useState([])
  const [timeframe, setTimeframe] = useState('all')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (localStorage.getItem('admin_logged_in') !== 'yes') {
        router.push('/admin')
        return
      }
      setLoggedIn(true)
      loadStats()
    }
  }, [])

  const loadStats = () => {
    try {
      const data = JSON.parse(localStorage.getItem('desc_history') || '[]')
      setHistory(data)
      setGenerations(data.length)
    } catch { setGenerations(0); setHistory([]) }
  }

  const clearHistory = () => {
    if (confirm('Delete all history?')) {
      localStorage.removeItem('desc_history')
      loadStats()
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_logged_in')
    router.push('/admin')
  }

  if (!loggedIn) return null

  const filteredHistory = timeframe === 'all' ? history : history.filter(h => {
    const days = parseInt(timeframe)
    const cutoff = Date.now() - days * 86400000
    return h.timestamp > cutoff
  })

  const todayGens = history.filter(h => h.timestamp > Date.now() - 86400000).length

  const getRevenue = (genCount) => {
    if (genCount <= 5) return '$0 (free)'
    const paidGens = genCount - 5
    const proUsers = Math.max(1, Math.floor(paidGens / 100))
    return `$${(proUsers * 9.99).toFixed(2)} (${proUsers} subs)`
  }

  return (
    <>
      <Head><title>Admin Dashboard - DescriptAI</title></Head>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">📊 Admin Dashboard</h1>
            <div className="flex items-center gap-4">
              <a href="/" className="text-sm text-primary-600 hover:text-primary-700">View Site</a>
              <button onClick={handleLogout} className="text-sm text-red-600 hover:text-red-700">Logout</button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Descriptions" value={generations} icon="📝" />
            <StatCard title="Today" value={todayGens} icon="📅" />
            <StatCard title="Est. Revenue" value={getRevenue(generations)} icon="💰" />
            <StatCard title="Status" value="Live ✅" icon="🚀" />
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-8">
            <h2 className="text-lg font-semibold mb-4">⚡ Quick Actions</h2>
            <div className="flex flex-wrap gap-3">
              <a href="/generate" className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
                + Generate Description
              </a>
              <a href="/pricing" className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">
                View Pricing
              </a>
              <a href="/blog" className="px-4 py-2 bg-gray-600 text-white rounded-lg text-sm font-medium hover:bg-gray-700">
                Manage Blog
              </a>
              <button onClick={clearHistory} className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200">
                Clear History
              </button>
            </div>
          </div>

          {/* History */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold">📋 Recent Generations</h2>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
              >
                <option value="all">All Time</option>
                <option value="1">Today</option>
                <option value="7">Last 7 Days</option>
                <option value="30">Last 30 Days</option>
              </select>
            </div>
            <div className="divide-y divide-gray-200">
              {filteredHistory.length === 0 ? (
                <p className="p-6 text-gray-500 text-center">No generations yet. Share your site!</p>
              ) : (
                filteredHistory.slice().reverse().slice(0, 50).map((item, i) => (
                  <div key={i} className="p-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900">{item.product}</span>
                      <span className="text-xs text-gray-500">{new Date(item.timestamp).toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{item.headline}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
