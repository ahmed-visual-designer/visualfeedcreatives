'use client'

import React from 'react'

interface SocialLink {
  name: string
  href: string
  icon: React.ReactNode
  label: string
}

export default function Footer() {
  const socialLinks: SocialLink[] = [
    {
      name: 'Portfolio',
      href: 'https://ahmed-hany-portfolio-tau.vercel.app/',
      label: 'Portfolio (Ahmed Hany)',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/201062666981',
      label: 'WhatsApp (+20 106 266 6981)',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.44 0-2.85-.38-4.09-1.1l-.29-.17-3.05.8 1.02-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.3c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.19-.09-1.12-.55-1.29-.62-.17-.06-.3-.09-.43.09-.12.19-.49.62-.6.75-.11.12-.22.14-.41.05-.19-.09-.79-.29-1.51-.93-.56-.5-.94-1.11-1.05-1.3-.11-.19-.01-.29.08-.38.08-.09.19-.22.29-.34.09-.11.12-.19.19-.31.06-.12.03-.24-.02-.34-.05-.09-.43-1.04-.6-1.42-.16-.38-.32-.33-.43-.33-.11 0-.24-.01-.37-.01-.13 0-.34.05-.52.24-.18.19-.68.66-.68 1.62s.7 1.88.79 2.01c.1.13 1.37 2.09 3.32 2.93.46.2.83.32 1.11.41.47.15.89.13 1.23.08.38-.06 1.12-.46 1.28-.9.16-.44.16-.82.11-.9-.05-.08-.18-.13-.37-.22z" />
        </svg>
      ),
    },
  ]

  return (
    <footer
      style={{
        marginTop: 'auto',
        borderTop: '1px solid rgba(0, 31, 96, 0.07)',
        background: 'rgba(255, 255, 255, 0.65)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        padding: '18px 24px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
        }}
      >
        {/* Subtle Creator Credit */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
          <span>Crafted with</span>
          <span style={{ color: '#ff4d00', fontSize: '11px' }}>✦</span>
          <span>by</span>
          <a
            href="https://ahmed-hany-portfolio-tau.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontWeight: 700,
              color: '#001f60',
              letterSpacing: '0.02em',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#ff4d00')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#001f60')}
          >
            Ahmed Hany
          </a>
          <span style={{ color: 'rgba(0, 31, 96, 0.2)', margin: '0 2px' }}>•</span>
          <span style={{ color: 'var(--text-muted)' }}>Visual Feed</span>
        </div>

        {/* Minimal Social Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              title={item.label}
              aria-label={item.label}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                color: '#4e5f80',
                background: 'rgba(0, 31, 96, 0.04)',
                border: '1px solid rgba(0, 31, 96, 0.08)',
                transition: 'all 0.2s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#ff4d00'
                e.currentTarget.style.background = 'rgba(255, 77, 0, 0.08)'
                e.currentTarget.style.borderColor = 'rgba(255, 77, 0, 0.25)'
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#4e5f80'
                e.currentTarget.style.background = 'rgba(0, 31, 96, 0.04)'
                e.currentTarget.style.borderColor = 'rgba(0, 31, 96, 0.08)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
