'use client'

import { useState, useEffect } from 'react'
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
  adaptQueryForPlatform,
} from '@/lib/constants'

interface CustomPlatformItem {
  id: string
  name: string
  color: string
  homeUrl: string
  searchUrlTemplate: string
}

interface SearchSessionData {
  query?: string
  adType?: string
  industry?: string
  designStyle?: string
  targetAudience?: string
  targetPlatform?: string
  keywords?: string[]
  selectedKeyword?: string
}

function getSavedSearchSession(): SearchSessionData {
  if (typeof window === 'undefined') return {}
  try {
    const raw = sessionStorage.getItem('visualfeed_search_session_v1')
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export default function SearchPage() {
  const [query, setQuery] = useState<string>(() => getSavedSearchSession().query || '')
  const [adType, setAdType] = useState<string>(() => getSavedSearchSession().adType || '')
  const [industry, setIndustry] = useState<string>(() => getSavedSearchSession().industry || '')
  const [designStyle, setDesignStyle] = useState<string>(() => getSavedSearchSession().designStyle || '')
  const [targetAudience, setTargetAudience] = useState<string>(() => getSavedSearchSession().targetAudience || '')
  const [targetPlatform, setTargetPlatform] = useState<string>(() => getSavedSearchSession().targetPlatform || '')

  // Custom platforms state initialized lazily from localStorage
  const [customPlatforms, setCustomPlatforms] = useState<CustomPlatformItem[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const saved = localStorage.getItem('visualfeed_custom_platforms_v1')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [showAddPlatform, setShowAddPlatform] = useState(false)
  const [newPlatformName, setNewPlatformName] = useState('')
  const [newPlatformUrl, setNewPlatformUrl] = useState('')

  function handleAddCustomPlatform(e: React.FormEvent) {
    e.preventDefault()
    if (!newPlatformName.trim() || !newPlatformUrl.trim()) return

    const newPlatform: CustomPlatformItem = {
      id: 'custom_' + Date.now(),
      name: newPlatformName.trim(),
      color: '#001f60',
      homeUrl: newPlatformUrl.split('?')[0],
      searchUrlTemplate: newPlatformUrl,
    }

    const updated = [...customPlatforms, newPlatform]
    setCustomPlatforms(updated)
    try {
      localStorage.setItem('visualfeed_custom_platforms_v1', JSON.stringify(updated))
    } catch {}
    
    setNewPlatformName('')
    setNewPlatformUrl('')
    setShowAddPlatform(false)
  }

  const allPlatforms = [
    ...PLATFORMS,
    ...customPlatforms.map((cp) => ({
      id: cp.id,
      name: cp.name,
      color: cp.color,
      homeUrl: cp.homeUrl,
      searchUrl: (keyword?: string) =>
        keyword?.trim()
          ? cp.searchUrlTemplate.includes('{query}')
            ? cp.searchUrlTemplate.replace('{query}', encodeURIComponent(keyword.trim()))
            : `${cp.searchUrlTemplate}${cp.searchUrlTemplate.includes('?') ? '&q=' : '?q='}${encodeURIComponent(keyword.trim())}`
          : cp.homeUrl,
    }))
  ]

  // Keywords state initialized lazily from sessionStorage
  const [keywords, setKeywords] = useState<string[]>(() => getSavedSearchSession().keywords || [])
  const [selectedKeyword, setSelectedKeyword] = useState<string>(() => getSavedSearchSession().selectedKeyword || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Automatically persist search session whenever any parameter or keyword changes
  useEffect(() => {
    try {
      sessionStorage.setItem(
        'visualfeed_search_session_v1',
        JSON.stringify({
          query,
          adType,
          industry,
          designStyle,
          targetAudience,
          targetPlatform,
          keywords,
          selectedKeyword,
        })
      )
    } catch {}
  }, [query, adType, industry, designStyle, targetAudience, targetPlatform, keywords, selectedKeyword])

  function handleClearSearch() {
    setQuery('')
    setAdType('')
    setIndustry('')
    setDesignStyle('')
    setTargetAudience('')
    setTargetPlatform('')
    setKeywords([])
    setSelectedKeyword('')
    setError('')
    try {
      sessionStorage.removeItem('visualfeed_search_session_v1')
    } catch {}
  }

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
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error generating keywords. Please try again.'
      setError(msg)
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

  function handleOpenAll() {
    allPlatforms.forEach((p) => {
      window.open(p.searchUrl(effectiveQuery), '_blank')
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
            اللهم صل على سيدنا محمد 🇵🇸 🤍
          </p>
        </div>

        {/* Search & Filter Glass Box */}
        <div className="glass-card" style={{ padding: '26px 30px', marginBottom: '36px', animation: 'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}>
          <form onSubmit={handleGenerateKeywords} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Main Input Row */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '280px', position: 'relative' }}>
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
                    width: '100%',
                    padding: query ? '14px 42px 14px 18px' : '14px 18px',
                    fontSize: '15px',
                    borderRadius: 'var(--radius-md)',
                  }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      if (!keywords.includes(selectedKeyword)) {
                        setSelectedKeyword('')
                      }
                    }}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      fontSize: '14px',
                      padding: '4px 6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    title="Clear input"
                  >
                    ✕
                  </button>
                )}
              </div>
              <button
                id="generate-keywords-btn"
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ padding: '14px 28px', fontSize: '15px', minWidth: '200px' }}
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
              {(query || selectedKeyword || keywords.length > 0 || adType || industry || designStyle) && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="btn-ghost"
                  style={{
                    padding: '14px 20px',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#dc2626',
                    border: '1px solid rgba(220, 38, 38, 0.25)',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(220, 38, 38, 0.05)',
                    whiteSpace: 'nowrap',
                  }}
                  title="Reset all search fields and generated keywords"
                >
                  ✕ Reset Search
                </button>
              )}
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
              {/* Deliverable / Category */}
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#001f60', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  Deliverable / Category
                </label>
                <select
                  value={adType}
                  onChange={(e) => setAdType(e.target.value)}
                  className="select-glass"
                >
                  <option value="">⚡ All Deliverables & Categories</option>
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
                  ? 'Click any platform below to view direct visual results in real-time:'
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
                  onClick={handleOpenAll}
                  className="btn-secondary"
                  style={{ fontSize: '13px', padding: '9px 18px' }}
                  title="Open all 12 platform search results in new tabs"
                >
                  ↗ Open All 12 Engines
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
            {allPlatforms.map((platform) => {
              const searchLink = platform.searchUrl(effectiveQuery)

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

                  {/* Smart Platform Query Indicator (e.g. for Frameset / Film-Grab) */}
                  {(() => {
                    const platformQuery = adaptQueryForPlatform(platform.id, effectiveQuery)
                    const isAdapted = Boolean(effectiveQuery && platformQuery !== effectiveQuery)
                    if (!isAdapted) return null
                    return (
                      <div
                        style={{
                          fontSize: '11px',
                          color: '#047857',
                          background: 'rgba(16, 185, 129, 0.08)',
                          border: '1px solid rgba(16, 185, 129, 0.25)',
                          borderRadius: '6px',
                          padding: '4px 8px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontWeight: 600,
                        }}
                      >
                        <span>🎬</span>
                        <span>Auto-adapted for film stills: &ldquo;{platformQuery}&rdquo;</span>
                      </div>
                    )
                  })()}

                  {/* Single Clean Prominent Full-Width Action Button */}
                  <div style={{ display: 'flex', marginTop: 'auto' }}>
                    <a
                      href={searchLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        fontSize: '13px',
                        textDecoration: 'none',
                        textAlign: 'center',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                      }}
                    >
                      <span>
                        {effectiveQuery
                          ? adaptQueryForPlatform(platform.id, effectiveQuery) !== effectiveQuery
                            ? `Search "${adaptQueryForPlatform(platform.id, effectiveQuery)}" on ${platform.name}`
                            : `Search on ${platform.name}`
                          : `Visit ${platform.name}`}
                      </span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              )
            })}

            {/* Add Custom Platform Card */}
            <div
              style={{
                padding: '20px 18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '16px',
                borderRadius: 'var(--radius-lg)',
                border: '1px dashed rgba(0, 31, 96, 0.2)',
                background: 'rgba(255, 255, 255, 0.4)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                minHeight: '180px',
              }}
              onClick={() => setShowAddPlatform(true)}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.8)'
                e.currentTarget.style.borderColor = '#ff4d00'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.4)'
                e.currentTarget.style.borderColor = 'rgba(0, 31, 96, 0.2)'
              }}
            >
              <div style={{ fontSize: '32px', color: '#ff4d00' }}>+</div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#001f60' }}>Add Custom Site</div>
            </div>
          </div>
        </div>

        {/* Add Platform Modal */}
        {showAddPlatform && (
          <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0, 31, 96, 0.4)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999
          }}>
            <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ margin: 0, fontSize: '18px', color: '#001f60' }}>Add Search Platform</h3>
                <button type="button" onClick={() => setShowAddPlatform(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: 'var(--text-muted)' }}>✕</button>
              </div>
              
              <form onSubmit={handleAddCustomPlatform} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#001f60' }}>Site Name</label>
                  <input
                    required
                    type="text"
                    value={newPlatformName}
                    onChange={(e) => setNewPlatformName(e.target.value)}
                    placeholder="e.g. My Inspiration Site"
                    className="input-glass"
                    style={{ width: '100%', padding: '12px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#001f60' }}>Search URL</label>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: '0 0 6px 0' }}>Add <code>{'{query}'}</code> where the search text should go.</p>
                  <input
                    required
                    type="url"
                    value={newPlatformUrl}
                    onChange={(e) => setNewPlatformUrl(e.target.value)}
                    placeholder="https://example.com/search?q={query}"
                    className="input-glass"
                    style={{ width: '100%', padding: '12px' }}
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ padding: '12px', marginTop: '8px' }}>
                  Add Platform
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
