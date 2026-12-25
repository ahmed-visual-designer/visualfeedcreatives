'use client'

import React from 'react'
import { SOCIAL_LINKS } from '@/lib/constants'

interface SocialLinkItem {
  name: string
  href: string
  label: string
  accent: string
  icon: React.ReactNode
}

export default function Footer() {
  const socialLinks: SocialLinkItem[] = [
    {
      name: 'Portfolio',
      href: SOCIAL_LINKS.portfolio,
      label: 'Ahmed Hany Portfolio',
      accent: '#FD4900',
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: SOCIAL_LINKS.instagram,
      label: 'Instagram (@ahmed_visual_designer)',
      accent: '#E1306C',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: 'Behance',
      href: SOCIAL_LINKS.behance,
      label: 'Behance (ahmedhanydesign)',
      accent: '#1769FF',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H13.5c.13 3.2 3.483 3.23 4.97 2.028H23.726zm-7.727-3.949c.13-2.137-1.18-2.898-2.345-2.898-1.28 0-2.426.836-2.426 2.898h4.771zM7.228 10.74c1.19-.34 1.95-1.28 1.95-2.58 0-2.5-1.89-3.66-4.63-3.66H0v15h4.86c2.95 0 5.04-1.39 5.04-4.14 0-1.87-1.13-3.13-2.67-3.62zM2.87 6.8h1.8c1.39 0 2.22.61 2.22 1.77 0 1.25-.87 1.83-2.26 1.83H2.87V6.8zm2.03 10.4H2.87v-4.32h2.09c1.61 0 2.49.69 2.49 2.15 0 1.48-.96 2.17-2.55 2.17z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: SOCIAL_LINKS.youtube,
      label: 'YouTube (@AhmedVisual_Designer)',
      accent: '#FF0000',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      href: SOCIAL_LINKS.tiktok,
      label: 'TikTok (@ahmed_visual_designer)',
      accent: '#111827',
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: SOCIAL_LINKS.linkedin,
      label: 'LinkedIn (ahmedhanydesign)',
      accent: '#0A66C2',
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      href: SOCIAL_LINKS.whatsapp,
      label: 'WhatsApp',
      accent: '#25D366',
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.44 0-2.85-.38-4.09-1.1l-.29-.17-3.05.8 1.02-2.97-.19-.3a8.18 8.18 0 0 1-1.26-4.3c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.19-.09-1.12-.55-1.29-.62-.17-.06-.3-.09-.43.09-.12.19-.49.62-.6.75-.11.12-.22.14-.41.05-.19-.09-.79-.29-1.51-.93-.56-.5-.94-1.11-1.05-1.3-.11-.19-.01-.29.08-.38.08-.09.19-.22.29-.34.09-.11.12-.19.19-.31.06-.12.03-.24-.02-.34-.05-.09-.43-1.04-.6-1.42-.16-.38-.32-.33-.43-.33-.11 0-.24-.01-.37-.01-.13 0-.34.05-.52.24-.18.19-.68.66-.68 1.62s.7 1.88.79 2.01c.1.13 1.37 2.09 3.32 2.93.46.2.83.32 1.11.41.47.15.89.13 1.23.08.38-.06 1.12-.46 1.28-.9.16-.44.16-.82.11-.9-.05-.08-.18-.13-.37-.22z" />
        </svg>
      ),
    },
  ]

  return (
    <footer
      style={{
        marginTop: 'auto',
        borderTop: '1px solid rgba(6, 18, 69, 0.08)',
        background: 'rgba(255, 255, 255, 0.65)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.8)',
        padding: '16px 22px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            fontSize: '13px',
            color: 'var(--text-secondary)',
            fontWeight: 500,
          }}
        >
          <span>Crafted by</span>
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontWeight: 800,
              color: '#061245',
              textDecoration: 'none',
              letterSpacing: '-0.01em',
            }}
          >
            Ahmed <span className="gradient-orange">Visual Designer</span>
          </a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              title={item.label}
              aria-label={item.label}
              className="liquid-pill social-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '5px 11px',
                fontSize: '12px',
                fontWeight: 600,
                color: '#061245',
                textDecoration: 'none',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', color: item.accent }}>
                {item.icon}
              </span>
              <span>{item.name}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
