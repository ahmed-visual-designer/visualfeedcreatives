'use client'

import React, { useState } from 'react'
import {
  SHUTTERSTOCK_VAULT_CATEGORIES,
  SHUTTERSTOCK_CONTRIBUTORS,
  ContributorSpecialty,
  getContributorUrl,
} from '@/lib/constants'
import { ShutterstockIcon } from '@/components/PlatformIcons'

interface ShutterstockStudioProps {
  activeQuery: string
  onUseInSearch?: (kw: string) => void
}

const SPECIALTY_TABS: { value: ContributorSpecialty; label: string }[] = [
  { value: 'all', label: 'All (13)' },
  { value: 'surreal', label: 'Surreal' },
  { value: 'models', label: 'Models & Poses' },
  { value: 'angles', label: 'Angles & Sets' },
  { value: 'cutouts', label: 'Cutouts' },
]

export default function ShutterstockStudio({ activeQuery, onUseInSearch }: ShutterstockStudioProps) {
  const [activeVaultTab, setActiveVaultTab] = useState<'angles' | 'monochrome' | 'metaphors' | 'cutouts'>('angles')
  const [combineWithQuery, setCombineWithQuery] = useState(false)
  const [portfolioSearch, setPortfolioSearch] = useState(activeQuery || '')
  const [lastSyncedQuery, setLastSyncedQuery] = useState(activeQuery)
  const [specialtyFilter, setSpecialtyFilter] = useState<ContributorSpecialty>('all')

  if (activeQuery !== lastSyncedQuery) {
    setLastSyncedQuery(activeQuery)
    setPortfolioSearch(activeQuery || '')
  }

  const currentVault =
    SHUTTERSTOCK_VAULT_CATEGORIES.find((c) => c.id === activeVaultTab) || SHUTTERSTOCK_VAULT_CATEGORIES[0]

  const filteredContributors = SHUTTERSTOCK_CONTRIBUTORS.filter((c) =>
    specialtyFilter === 'all' ? true : c.specialty === specialtyFilter
  )

  function buildVaultSearchTerm(chipKeyword: string): string {
    const cleanSubject = portfolioSearch.trim()
    if (!combineWithQuery || !cleanSubject) return chipKeyword
    if (chipKeyword.toLowerCase().includes(cleanSubject.toLowerCase())) return chipKeyword
    return `${cleanSubject} ${chipKeyword}`
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', animation: 'fadeInUp 0.35s ease' }}>
      {/* Section 1: Pro Stock Contributors Hub */}
      <section className="glass-card" style={{ padding: '24px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
            marginBottom: '18px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'rgba(238, 34, 34, 0.1)',
                border: '1px solid rgba(238, 34, 34, 0.24)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShutterstockIcon size={22} color="#EE2222" />
            </div>
            <div>
              <h2
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '18px',
                  fontWeight: 800,
                  color: '#061245',
                }}
              >
                Shutterstock Photographers
              </h2>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                13 Pro Contributors · Search directly inside their portfolios
              </span>
            </div>
          </div>

          <div style={{ flex: '1 1 280px', maxWidth: '400px', position: 'relative' }}>
            <input
              type="text"
              value={portfolioSearch}
              onChange={(e) => setPortfolioSearch(e.target.value)}
              placeholder="Search inside portfolios... (e.g. coffee, low angle)"
              className="input-glass"
              style={{ padding: '10px 34px 10px 14px', fontSize: '13px' }}
            />
            {portfolioSearch && (
              <button
                type="button"
                onClick={() => setPortfolioSearch('')}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  border: 'none',
                  background: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  fontSize: '13px',
                }}
                title="Clear"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Specialty Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '16px' }}>
          {SPECIALTY_TABS.map((tab) => {
            const active = specialtyFilter === tab.value
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setSpecialtyFilter(tab.value)}
                style={{
                  padding: '6px 13px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: active ? '1px solid #061245' : '1px solid rgba(6, 18, 69, 0.1)',
                  background: active ? '#061245' : 'rgba(255, 255, 255, 0.72)',
                  color: active ? '#ffffff' : '#061245',
                  transition: 'all 0.18s ease',
                }}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Contributors Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
            gap: '12px',
          }}
        >
          {filteredContributors.map((contrib) => {
            const href = getContributorUrl(contrib.slug, portfolioSearch)
            return (
              <a
                key={contrib.slug}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="engine-card"
                style={{
                  textDecoration: 'none',
                  padding: '14px 15px',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 800, color: '#061245' }}>
                    {contrib.name}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#FD4900',
                      background: 'rgba(253, 73, 0, 0.09)',
                      padding: '2px 8px',
                      borderRadius: 'var(--radius-full)',
                    }}
                  >
                    {portfolioSearch.trim() ? 'Search ↗' : 'Top ↗'}
                  </span>
                </div>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  {contrib.tag}
                </span>
                {portfolioSearch.trim() && (
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: '#00227C',
                      background: 'rgba(0, 34, 124, 0.06)',
                      padding: '2px 8px',
                      borderRadius: '6px',
                      alignSelf: 'flex-start',
                      marginTop: '2px',
                    }}
                  >
                    🔍 {portfolioSearch.trim()}
                  </span>
                )}
              </a>
            )
          })}
        </div>
      </section>

      {/* Section 2: Secret Keywords & Camera Angles Vault */}
      <section className="glass-card" style={{ padding: '24px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '14px',
          }}
        >
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#061245', fontFamily: 'Space Grotesk, sans-serif' }}>
              Secret Keywords Vault
            </h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {currentVault.arabicHint}
            </span>
          </div>

          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '5px 12px',
              borderRadius: 'var(--radius-full)',
              background: combineWithQuery ? 'rgba(253, 73, 0, 0.12)' : 'rgba(255, 255, 255, 0.72)',
              border: combineWithQuery ? '1px solid rgba(253, 73, 0, 0.4)' : '1px solid rgba(6, 18, 69, 0.12)',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 600,
              color: combineWithQuery ? '#FD4900' : '#061245',
            }}
          >
            <input
              type="checkbox"
              checked={combineWithQuery}
              onChange={(e) => setCombineWithQuery(e.target.checked)}
              style={{ accentColor: '#FD4900', cursor: 'pointer' }}
            />
            <span>+ Combine {portfolioSearch.trim() ? `("${portfolioSearch.trim()}")` : 'with query'}</span>
          </label>
        </div>

        {/* Vault Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '14px' }}>
          {SHUTTERSTOCK_VAULT_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeVaultTab
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveVaultTab(cat.id)}
                style={{
                  padding: '7px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: isActive ? '1px solid #FD4900' : '1px solid rgba(6, 18, 69, 0.1)',
                  background: isActive ? 'var(--vura-orange-gradient)' : 'rgba(255, 255, 255, 0.75)',
                  color: isActive ? '#ffffff' : '#061245',
                  transition: 'all 0.18s ease',
                }}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Keyword Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {currentVault.keywords.map((kw) => {
            const finalTerm = buildVaultSearchTerm(kw)
            const shutterstockHref = `https://www.shutterstock.com/search/${encodeURIComponent(finalTerm)}`
            return (
              <div
                key={kw}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(255, 255, 255, 0.88)',
                  border: '1px solid rgba(6, 18, 69, 0.11)',
                  overflow: 'hidden',
                }}
              >
                <a
                  href={shutterstockHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '6px 12px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    color: '#061245',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  <span style={{ color: '#EE2222', fontWeight: 800 }}>↗</span>
                  <span>{finalTerm}</span>
                </a>
                {onUseInSearch && (
                  <button
                    type="button"
                    onClick={() => onUseInSearch(kw)}
                    title="Use in Global Visual Search"
                    style={{
                      padding: '6px 10px',
                      border: 'none',
                      borderLeft: '1px solid rgba(6, 18, 69, 0.08)',
                      background: 'rgba(6, 18, 69, 0.03)',
                      color: 'var(--text-muted)',
                      fontSize: '11px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Use
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
