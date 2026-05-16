import { useState, useEffect } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'

const ADMIN_PASSWORD = 'admin123' // Change this!

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('admin_logged_in') === 'yes') {
      router.push('/admin/dashboard')
    }
  }, [])

  const handleLogin = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem('admin_logged_in', 'yes')
      router.push('/admin/dashboard')
    } else {
      setError('Wrong password!')
    }
  }

  return (
    <>
      <Head><title>Admin Login - DescriptAI</title></Head>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">
          <h1 className="text-2xl font-bold text-center mb-6">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
            />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button type="submit" className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-700">
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  )
}
