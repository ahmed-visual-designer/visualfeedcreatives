'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { logout, getCurrentUserEmail } from '@/app/auth/actions'

interface HeaderProps {
  userEmail?: string | null
}

export default function Header({ userEmail: initialEmail }: HeaderProps) {
  const pathname = usePathname()
  const [email, setEmail] = useState<string | null>(initialEmail || null)

  useEffect(() => {
    if (initialEmail !== undefined) {
      setEmail(initialEmail)
      return
    }
    getCurrentUserEmail().then((userEmail) => {
      if (userEmail) setEmail(userEmail)
    })
  }, [initialEmail])

  const navLinks = [
    { href: '/search', label: 'AI Search' },
    { href: '/dashboard', label: 'Mood Boards' },
  ]

  return (
    <header className="apple-nav">
      <div
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          height: '68px',
          padding: '0 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Brand Logo: Visual Feed */}
        <Link
          href="/dashboard"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            color: 'inherit',
          }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: '#001f60',
              border: '1px solid rgba(0, 31, 96, 0.15)',
              boxShadow: '0 4px 16px rgba(0, 31, 96, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            {/* Orange diamond accent */}
            <div
              style={{
                width: '12px',
                height: '12px',
                background: '#ff4d00',
                transform: 'rotate(45deg)',
                boxShadow: '0 0 10px rgba(255, 77, 0, 0.6)',
                borderRadius: '2px',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '20px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                color: '#001f60',
              }}
            >
              Visual <span className="gradient-orange">Feed</span>
            </span>
            <span
              style={{
                fontSize: '10px',
                fontWeight: 700,
                color: 'var(--text-muted)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              Creative Research
            </span>
          </div>
        </Link>

        {/* Navigation - Apple Liquid Segmented Controls */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            background: 'rgba(0, 31, 96, 0.05)',
            border: '1px solid rgba(0, 31, 96, 0.08)',
            padding: '4px',
            borderRadius: 'var(--radius-full)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: '7px 18px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '13px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  color: isActive ? '#ffffff' : '#001f60',
                  background: isActive ? 'var(--vura-orange-gradient)' : 'transparent',
                  boxShadow: isActive ? '0 2px 10px rgba(255, 77, 0, 0.3)' : 'none',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* User Profile / Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {email ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  padding: '6px 14px',
                  background: 'rgba(255, 255, 255, 0.8)',
                  border: '1px solid rgba(0, 31, 96, 0.1)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: '#001f60',
                  maxWidth: '180px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {email}
              </div>
              <form action={logout}>
                <button
                  type="submit"
                  className="btn-ghost"
                  style={{ fontSize: '12px', padding: '6px 12px' }}
                >
                  Sign Out
                </button>
              </form>
            </div>
          ) : (
            <Link href="/login" className="btn-secondary" style={{ padding: '8px 18px', fontSize: '13px' }}>
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
