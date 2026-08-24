'use client'

import { useState } from 'react'
import Link from 'next/link'
import { register } from '@/app/auth/actions'
import Footer from '@/components/Footer'

export default function RegisterPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const formData = new FormData(e.currentTarget)
    const result = await register(formData)
    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <main style={{ flex: 1, position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{ width: '100%', maxWidth: '440px', animation: 'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}>
          {/* Brand Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', justifyContent: 'center' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #001f60 0%, #ff4d00 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(255, 77, 0, 0.3)',
              }}
            >
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  background: '#ff4d00',
                  transform: 'rotate(45deg)',
                }}
              />
            </div>
            <Link href="/" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', fontWeight: 800, textDecoration: 'none', color: 'inherit' }}>
              Visual <span className="gradient-orange">Feed</span>
            </Link>
          </div>

          {/* Card */}
          <div className="glass-card" style={{ padding: '38px 34px' }}>
            <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '24px', fontWeight: 800, marginBottom: '6px' }}>
              Create an account
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '26px' }}>
              Start curating mood boards & multi-engine feeds
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {error && (
                <div style={{
                  padding: '12px 14px',
                  background: 'rgba(239,68,68,0.12)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  borderRadius: 'var(--radius-md)',
                  color: '#dc2626',
                  fontSize: '13px'
                }}>
                  {error}
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Email or Username
                </label>
                <input
                  id="register-email-input"
                  name="email"
                  type="text"
                  required
                  placeholder="name@example.com"
                  className="input-glass"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Password (min 6 characters)
                </label>
                <input
                  id="register-password-input"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  minLength={6}
                  className="input-glass"
                />
              </div>

              <button
                id="register-submit-btn"
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ width: '100%', marginTop: '6px', padding: '13px', fontSize: '15px' }}
              >
                {loading ? <span className="spinner" /> : 'Create Account'}
              </button>
            </form>

            <p style={{ marginTop: '24px', textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
              Already have an account?{' '}
              <Link href="/login" style={{ color: '#ff4d00', textDecoration: 'none', fontWeight: 700 }}>
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
