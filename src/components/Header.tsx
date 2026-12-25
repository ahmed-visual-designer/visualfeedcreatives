'use client'

import React from 'react'
import { VisualFeedLogo } from '@/components/PlatformIcons'

export type ActiveTab = 'search' | 'shutterstock'

interface HeaderProps {
  activeTab: ActiveTab
  onTabChange: (tab: ActiveTab) => void
  onOpenAddSite: () => void
}

export default function Header({ activeTab, onTabChange, onOpenAddSite }: HeaderProps) {
  return (
    <header className="apple-nav">
      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          height: '66px',
          padding: '0 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onTabChange('search')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '11px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', filter: 'drop-shadow(0 5px 12px rgba(6, 18, 69, 0.16))' }}>
            <VisualFeedLogo size={36} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '19px',
                fontWeight: 800,
                letterSpacing: '-0.025em',
                lineHeight: 1.05,
                color: '#061245',
              }}
            >
              Visual<span className="gradient-orange">Feed</span>
            </span>
            <span
              style={{
                fontSize: '9px',
                fontWeight: 800,
                color: 'var(--text-muted)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginTop: '2px',
              }}
            >
              GLOBAL VISUAL SEARCH
            </span>
          </div>
        </button>

        {/* Clean 2-Section Liquid Glass Segmented Control */}
        <nav
          aria-label="Sections"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            background: 'rgba(255, 255, 255, 0.62)',
            border: '1px solid rgba(6, 18, 69, 0.08)',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 4px 12px rgba(6, 18, 69, 0.04)',
            padding: '4px',
            borderRadius: 'var(--radius-full)',
            backdropFilter: 'blur(20px) saturate(180%)',
          }}
        >
          <button
            type="button"
            onClick={() => onTabChange('search')}
            style={{
              padding: '7px 18px',
              borderRadius: 'var(--radius-full)',
              fontSize: '13px',
              fontWeight: 700,
              border: 'none',
              cursor: 'pointer',
              color: activeTab === 'search' ? '#ffffff' : '#061245',
              background: activeTab === 'search' ? 'var(--vura-orange-gradient)' : 'transparent',
              boxShadow:
                activeTab === 'search'
                  ? '0 3px 12px rgba(253, 73, 0, 0.32), inset 0 1px 0 rgba(255,255,255,0.35)'
                  : 'none',
              transition: 'all var(--transition-spring)',
            }}
          >
            ✦ Visual Search
          </button>

          <button
            type="button"
            onClick={() => onTabChange('shutterstock')}
            style={{
              padding: '7px 18px',
              borderRadius: 'var(--radius-full)',
              fontSize: '13px',
              fontWeight: 700,
              border: 'none',
              cursor: 'pointer',
              color: activeTab === 'shutterstock' ? '#ffffff' : '#061245',
              background: activeTab === 'shutterstock' ? 'var(--vura-navy-gradient)' : 'transparent',
              boxShadow:
                activeTab === 'shutterstock'
                  ? '0 3px 12px rgba(6, 18, 69, 0.28), inset 0 1px 0 rgba(255,255,255,0.28)'
                  : 'none',
              transition: 'all var(--transition-spring)',
            }}
          >
            📸 Shutterstock Studio
          </button>
        </nav>

        {/* Quick Add Custom Site CTA */}
        <button
          type="button"
          onClick={onOpenAddSite}
          className="btn-secondary"
          style={{ padding: '7px 15px', fontSize: '12.5px', borderRadius: 'var(--radius-full)' }}
        >
          <span style={{ color: '#FD4900', fontWeight: 800, fontSize: '15px', lineHeight: 1 }}>+</span>
          <span>Add Site</span>
        </button>
      </div>
    </header>
  )
}
