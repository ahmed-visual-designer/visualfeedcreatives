'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname()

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
          href="/"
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

        {/* Quick Action CTA Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {pathname === '/dashboard' ? (
            <Link
              href="/search"
              className="btn-primary"
              style={{ padding: '8px 18px', fontSize: '13px' }}
            >
              ✦ Search Engines
            </Link>
          ) : (
            <Link
              href="/dashboard"
              className="btn-primary"
              style={{ padding: '8px 18px', fontSize: '13px' }}
            >
              🎨 My Mood Boards
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
