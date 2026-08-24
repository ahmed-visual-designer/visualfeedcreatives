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
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ahmedhanydesign',
      label: 'LinkedIn (Ahmed Hany)',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.66 1.66 0 0 0-1.66 1.66c0 .92.74 1.66 1.66 1.66.92 0 1.66-.74 1.66-1.66 0-.92-.74-1.66-1.66-1.66Z" />
        </svg>
      ),
    },
    {
      name: 'Behance',
      href: 'https://www.behance.net/l0g0inpocket',
      label: 'Behance Portfolio',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 7H16V8.5H22V7ZM7.5 12.5C8.8 12.5 9.8 11.6 9.8 10.3C9.8 9.2 9 8.5 7.8 8.5H3V16.5H8C9.3 16.5 10.3 15.5 10.3 14.1C10.3 13.2 9.7 12.6 8.7 12.5C9.7 12.4 10.3 11.8 10.3 10.8C10.3 9.4 9.1 8.5 7.5 8.5H4.8V11.2H7.5C8 11.2 8.3 11.5 8.3 11.9C8.3 12.3 8 12.5 7.5 12.5ZM4.8 10.1V9.7H7.4C7.8 9.7 8.1 9.9 8.1 10.3C8.1 10.7 7.8 10.9 7.4 10.9H4.8V10.1ZM4.8 15.3V13.7H7.7C8.2 13.7 8.6 14 8.6 14.5C8.6 15 8.2 15.3 7.7 15.3H4.8ZM18.8 10.5C16.4 10.5 14.6 12.1 14.6 14.5C14.6 16.9 16.4 18.5 18.9 18.5C20.7 18.5 22 17.5 22.5 16.1H20.7C20.4 16.8 19.7 17.2 18.9 17.2C17.6 17.2 16.6 16.2 16.4 14.9H22.7C22.8 14.7 22.8 14.5 22.8 14.3C22.8 12.1 21.1 10.5 18.8 10.5ZM16.4 13.6C16.7 12.4 17.6 11.7 18.8 11.7C19.9 11.7 20.8 12.4 21 13.6H16.4Z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/ahmed__visual_designer?igsi=MTk3cWZzcnYydDFjNw==',
      label: 'Instagram (@ahmed__visual_designer)',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@ahmed_visual_designer?_r=1&_t=ZS-99979mRLPrJ',
      label: 'TikTok (@ahmed_visual_designer)',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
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
    {
      name: 'Email',
      href: 'mailto:ahmedhanyramdan@gmail.com',
      label: 'Email (ahmedhanyramdan@gmail.com)',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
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
            href="https://www.linkedin.com/in/ahmedhanydesign"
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
