'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getPlatformIcon } from '@/components/PlatformIcons'
import {
  PLATFORMS,
  AD_TYPES,
  INDUSTRIES,
  DESIGN_STYLES,
  TARGET_AUDIENCES,
  TARGET_PLATFORMS,
} from '@/lib/constants'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [adType, setAdType] = useState('')
  const [industry, setIndustry] = useState('')
  const [designStyle, setDesignStyle] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [targetPlatform, setTargetPlatform] = useState('')

  // Empty initial keywords (generated on user demand)
  const [keywords, setKeywords] = useState<string[]>([])
  const [selectedKeyword, setSelectedKeyword] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Effective search query: active selected keyword, or typed query
  const effectiveQuery = (selectedKeyword || query).trim()

  async function handleGenerateKeywords(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim() && !industry) {
      setError('Please enter a campaign concept or select an industry to generate keywords')
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/generate-keywords', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          adType,
          industry,
          designStyle,
          targetAudience,
          targetPlatform,
        }),
      })

      const data = await res.json()

      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to generate keywords')
      }

      if (data.keywords && data.keywords.length > 0) {
        setKeywords(data.keywords)
        setSelectedKeyword(data.keywords[0])
      }
    } catch (err: any) {
      setError(err.message || 'Error generating keywords. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleOpenTop() {
    const topPlatforms = PLATFORMS.slice(0, 4)
    topPlatforms.forEach((p) => {
      window.open(p.searchUrl(effectiveQuery), '_blank')
    })
  }

  function handleOpenAllNoLogin() {
    const topPlatforms = PLATFORMS.slice(0, 4)
    topPlatforms.forEach((p) => {
      window.open(p.noLoginUrl(effectiveQuery), '_blank')
    })
  }

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ flex: 1, maxWidth: '1360px', width: '100%', margin: '0 auto', padding: '36px 28px 80px' }}>
        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '36px', animation: 'fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 16px',
              background: 'rgba(255, 77, 0, 0.1)',
              border: '1px solid rgba(255, 77, 0, 0.25)',
              borderRadius: 'var(--radius-full)',
              fontSize: '12px',
              fontWeight: 700,
              color: '#ff4d00',
              marginBottom: '14px',
            }}
          >
            ✦ MULTI-ENGINE VISUAL SEARCH
          </div>
          <h1
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: '10px',
              color: '#001f60',
            }}
          >
            Search Across <span className="gradient-orange">12 Visual Inspiration Libraries</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', maxWidth: '680px', margin: '0 auto' }}>
            Input your project theme to generate high-precision English design keywords, then explore instant visual search results across all platforms without login friction.
          </p>
        </div>

        {/* Search & Filter Glass Box */}
        <div className="glass-card" style={{ padding: '26px 30px', marginBottom: '36px', animation: 'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}>
          <form onSubmit={handleGenerateKeywords} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Main Input Row */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '280px' }}>
                <input
                  id="search-query-input"
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    if (selectedKeyword && !keywords.includes(selectedKeyword)) {
                      setSelectedKeyword('')
                    }
                  }}
                  placeholder="Enter campaign concept, brand, or theme.. (e.g. Educational campaign, Burger ad, Luxury perfume, Abaya fashion...)"
                  className="input-glass"
                  style={{
                    padding: '14px 18px',
                    fontSize: '15px',
                    borderRadius: 'var(--radius-md)',
                  }}
                />
              </div>
              <button
                id="generate-keywords-btn"
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ padding: '14px 28px', fontSize: '15px', minWidth: '220px' }}
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <span>✦ Generate Keywords</span>
                  </>
                )}
              </button>
            </div>

            {/* Filters Row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                gap: '12px',
                paddingTop: '14px',
                borderTop: '1px solid rgba(0, 31, 96, 0.08)',
              }}
            >
              {/* Ad Objective */}
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#001f60', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  Objective / Type
                </label>
                <select
                  value={adType}
                  onChange={(e) => setAdType(e.target.value)}
                  className="select-glass"
                >
                  <option value="">All Objectives</option>
                  {AD_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              {/* Industry */}
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#001f60', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  Industry / Niche
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="select-glass"
                >
                  <option value="">All Industries</option>
                  {INDUSTRIES.map((i) => (
                    <option key={i.value} value={i.value}>{i.label}</option>
                  ))}
                </select>
              </div>

              {/* Design Style */}
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#001f60', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  Visual Style & Art Direction
                </label>
                <select
                  value={designStyle}
                  onChange={(e) => setDesignStyle(e.target.value)}
                  className="select-glass"
                >
                  <option value="">All Styles</option>
                  {DESIGN_STYLES.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>

              {/* Target Audience */}
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#001f60', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  Target Audience
                </label>
                <select
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="select-glass"
                >
                  <option value="">All Audiences</option>
                  {TARGET_AUDIENCES.map((a) => (
                    <option key={a.value} value={a.value}>{a.label}</option>
                  ))}
                </select>
              </div>

              {/* Target Media */}
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#001f60', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  Target Media / Social
                </label>
                <select
                  value={targetPlatform}
                  onChange={(e) => setTargetPlatform(e.target.value)}
                  className="select-glass"
                >
                  <option value="">All Media</option>
                  {TARGET_PLATFORMS.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <div
                style={{
                  padding: '10px 16px',
                  background: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  color: '#dc2626',
                  fontSize: '13px',
                  fontWeight: 500,
                }}
              >
                {error}
              </div>
            )}
          </form>
        </div>

        {/* Generated English Keywords Section */}
        {keywords.length > 0 && (
          <div style={{ marginBottom: '36px', animation: 'fadeInUp 0.4s ease' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '18px', fontWeight: 800, color: '#001f60' }}>
                    AI-Generated Design Keywords
                  </h2>
                  <span style={{ fontSize: '11px', color: '#ff4d00', background: 'rgba(255, 77, 0, 0.1)', border: '1px solid rgba(255, 77, 0, 0.25)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontWeight: 700 }}>
                    ENGLISH ONLY
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Click any keyword to instantly redirect and update all 13 platforms:
                </p>
              </div>
              {selectedKeyword && (
                <button
                  type="button"
                  onClick={() => setSelectedKeyword('')}
                  className="btn-ghost"
                  style={{ fontSize: '12px', color: 'var(--text-muted)' }}
                >
                  Clear Selection ✕
                </button>
              )}
            </div>

            {/* Keyword Chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {keywords.map((kw, idx) => {
                const isSelected = kw === selectedKeyword
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedKeyword(kw === selectedKeyword ? '' : kw)}
                    className={`keyword-chip ${isSelected ? 'active' : ''}`}
                  >
                    <span style={{ color: isSelected ? '#ff4d00' : 'var(--text-muted)' }}>#</span>
                    <span>{kw}</span>
                    {isSelected && (
                      <span style={{ fontSize: '10px', background: '#ff4d00', color: 'white', borderRadius: '50%', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: '4px' }}>
                        ✓
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* 12 Platform Cards Section (Apple macOS Light Liquid Glass Grid) */}
        <div className="glass-card" style={{ padding: '30px', animation: 'fadeInUp 0.5s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '14px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '17px', fontWeight: 800, color: '#001f60' }}>
                  Visual Inspiration & Design Engines (12 Platforms)
                </span>
                {effectiveQuery && (
                  <span
                    style={{
                      padding: '4px 14px',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(255, 77, 0, 0.1)',
                      border: '1px solid rgba(255, 77, 0, 0.3)',
                      color: '#ff4d00',
                      fontSize: '13px',
                      fontWeight: 700,
                    }}
                  >
                    &ldquo;{effectiveQuery}&rdquo;
                  </span>
                )}
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {effectiveQuery
                  ? 'Click Direct Search or No-Login Bypass to inspect visual references across each library:'
                  : 'Click any platform to browse directly or type a keyword above to search instantly:'}
              </p>
            </div>

            {effectiveQuery && (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleOpenTop}
                  className="btn-primary"
                  style={{ fontSize: '13px', padding: '9px 18px' }}
                  title="Open Yandex, Behance, Pinterest, and Dribbble together"
                >
                  ↗ Open Top 4 Engines
                </button>
                <button
                  type="button"
                  onClick={handleOpenAllNoLogin}
                  className="btn-secondary"
                  style={{ fontSize: '13px', padding: '9px 18px' }}
                  title="Open visual search feeds with zero sign-in walls"
                >
                  ⚡ Browse No-Login
                </button>
              </div>
            )}
          </div>

          {/* 12 Platform Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
              gap: '18px',
            }}
          >
            {PLATFORMS.map((platform) => {
              const searchLink = platform.searchUrl(effectiveQuery)
              const noLoginLink = platform.noLoginUrl(effectiveQuery)

              return (
                <div
                  key={platform.id}
                  style={{
                    padding: '20px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '16px',
                    borderRadius: 'var(--radius-lg)',
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'rgba(255, 255, 255, 0.88)',
                    border: '1px solid rgba(0, 31, 96, 0.08)',
                    boxShadow: 'var(--apple-shadow-sm)',
                    transition: 'all var(--transition-base)',
                  }}
                  className="glass-card"
                >
                  {/* Color Accent Indicator Bar */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '3px',
                      backgroundColor: platform.color,
                    }}
                  />

                  {/* Top: Logo & Platform Identity */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '13px',
                        backgroundColor: `${platform.color}12`,
                        border: `1px solid ${platform.color}30`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: platform.color,
                        flexShrink: 0,
                        boxShadow: `0 4px 12px ${platform.color}15`,
                      }}
                    >
                      {getPlatformIcon(platform.id, 26, platform.color)}
                    </div>

                    <div>
                      <div style={{ fontWeight: 700, fontSize: '15px', color: '#001f60' }}>
                        {platform.name}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {platform.id === 'yandex' && 'Reverse & Visual Image Search'}
                        {platform.id === 'behance' && 'Branding & Case Studies'}
                        {platform.id === 'pinterest' && 'Visual Moodboards & Ideas'}
                        {platform.id === 'dribbble' && 'UI/UX & Graphic Shots'}
                        {platform.id === 'cosmos' && 'Curated Visual Discovery'}
                        {platform.id === 'shutterstock' && 'High-Res Stock & Vectors'}
                        {platform.id === 'frameset' && 'Cinematography Library'}
                        {platform.id === 'savee' && 'Minimalist Visual Bookmarks'}
                        {platform.id === 'adsoftheworld' && 'Global Ad Campaigns'}
                        {platform.id === 'theinspiration' && 'Design & Creative Grid'}
                        {platform.id === 'graphis' && 'Awarded Poster Design'}
                        {platform.id === 'filmgrab' && '35mm Film Screengrabs'}
                      </div>
                    </div>
                  </div>

                  {/* Dual Action Buttons */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <a
                      href={searchLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{
                        flex: 1,
                        padding: '9px 12px',
                        fontSize: '12px',
                        textDecoration: 'none',
                        textAlign: 'center',
                      }}
                    >
                      {effectiveQuery ? 'Direct Search ↗' : 'Visit Site ↗'}
                    </a>

                    {effectiveQuery && (
                      <a
                        href={noLoginLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                        style={{
                          padding: '9px 12px',
                          fontSize: '11px',
                          textDecoration: 'none',
                          color: '#001f60',
                          whiteSpace: 'nowrap',
                        }}
                        title="Search visuals directly with zero login wall"
                      >
                        ⚡ No-Login
                      </a>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
