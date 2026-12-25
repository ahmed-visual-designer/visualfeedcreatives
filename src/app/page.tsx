'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import Header, { ActiveTab } from '@/components/Header'
import Footer from '@/components/Footer'
import ShutterstockStudio from '@/components/ShutterstockStudio'
import { PlatformLogo } from '@/components/PlatformIcons'
import {
  PLATFORMS,
  REGION_TABS,
  CREATIVE_CATEGORIES,
  INDUSTRIES,
  DESIGN_STYLES,
  TARGET_AUDIENCES,
  SENSE_FEELINGS,
  BEHANCE_FIELD_MAP,
  adaptQueryForPlatform,
} from '@/lib/constants'
import {
  BehanceSortOption,
  CreativePillarGroup,
  PlatformRegion,
} from '@/lib/types'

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
  sense?: string
  behanceSort?: BehanceSortOption
  useBehanceField?: boolean
  keywords?: string[]
  pillars?: CreativePillarGroup[]
  aiBriefPrompt?: string
  selectedKeyword?: string
}

function getSavedSession(): SearchSessionData {
  if (typeof window === 'undefined') return {}
  try {
    const raw = sessionStorage.getItem('visualfeed_search_session_v3')
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('search')
  const [activeRegion, setActiveRegion] = useState<PlatformRegion>('all')
  const [showFilters, setShowFilters] = useState(false)

  const [query, setQuery] = useState<string>(() => getSavedSession().query || '')
  const [adType, setAdType] = useState<string>(() => getSavedSession().adType || '')
  const [industry, setIndustry] = useState<string>(() => getSavedSession().industry || '')
  const [designStyle, setDesignStyle] = useState<string>(() => getSavedSession().designStyle || '')
  const [targetAudience, setTargetAudience] = useState<string>(() => getSavedSession().targetAudience || '')
  const [sense, setSense] = useState<string>(() => getSavedSession().sense || '')

  const [behanceSort, setBehanceSort] = useState<BehanceSortOption>(
    () => getSavedSession().behanceSort || 'appreciations'
  )
  const [useBehanceField, setUseBehanceField] = useState<boolean>(
    () => getSavedSession().useBehanceField ?? true
  )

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

  const [keywords, setKeywords] = useState<string[]>(() => getSavedSession().keywords || [])
  const [pillars, setPillars] = useState<CreativePillarGroup[]>(() => getSavedSession().pillars || [])
  const [aiBriefPrompt, setAiBriefPrompt] = useState<string>(() => getSavedSession().aiBriefPrompt || '')
  const [selectedKeyword, setSelectedKeyword] = useState<string>(() => getSavedSession().selectedKeyword || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev))
    }, 2800)
  }, [])

  useEffect(() => {
    try {
      sessionStorage.setItem(
        'visualfeed_search_session_v3',
        JSON.stringify({
          query,
          adType,
          industry,
          designStyle,
          targetAudience,
          sense,
          behanceSort,
          useBehanceField,
          keywords,
          pillars,
          aiBriefPrompt,
          selectedKeyword,
        })
      )
    } catch {}
  }, [
    query,
    adType,
    industry,
    designStyle,
    targetAudience,
    sense,
    behanceSort,
    useBehanceField,
    keywords,
    pillars,
    aiBriefPrompt,
    selectedKeyword,
  ])

  const activeFiltersCount = [adType, industry, designStyle, targetAudience, sense].filter(Boolean).length

  // Direct keyword typed by user works immediately; generated keyword overrides only when selected
  const effectiveQuery = (selectedKeyword || query).trim()

  const allPlatforms = useMemo(() => {
    const customMapped = customPlatforms.map((cp) => ({
      id: cp.id,
      name: cp.name,
      tag: 'Custom Site',
      region: 'custom' as const,
      regionBadge: 'My Site',
      color: cp.color,
      homeUrl: cp.homeUrl,
      supportsSearch: true,
      detectDomain: '',
      isCustom: true,
      searchUrl: (keyword?: string) => {
        const q = keyword?.trim()
        if (!q) return cp.homeUrl
        if (cp.searchUrlTemplate.includes('{query}')) {
          return cp.searchUrlTemplate.replace('{query}', encodeURIComponent(q))
        }
        return `${cp.searchUrlTemplate}${cp.searchUrlTemplate.includes('?') ? '&q=' : '?q='}${encodeURIComponent(q)}`
      },
    }))

    return [
      ...PLATFORMS.map((p) => ({ ...p, isCustom: false })),
      ...customMapped,
    ]
  }, [customPlatforms])

  const visiblePlatforms = useMemo(() => {
    if (activeRegion === 'all') return allPlatforms
    return allPlatforms.filter((p) => p.region === activeRegion)
  }, [allPlatforms, activeRegion])

  function handleAddCustomPlatform(e: React.FormEvent) {
    e.preventDefault()
    if (!newPlatformName.trim() || !newPlatformUrl.trim()) return

    let normalizedUrl = newPlatformUrl.trim()
    if (!/^https?:\/\//i.test(normalizedUrl)) {
      normalizedUrl = `https://${normalizedUrl}`
    }
    let homeUrl = normalizedUrl.split('?')[0].replace(/\{query\}/g, '')
    try {
      const parsed = new URL(normalizedUrl.replace('{query}', 'test'))
      homeUrl = `${parsed.protocol}//${parsed.host}`
    } catch {}

    const newPlatform: CustomPlatformItem = {
      id: 'custom_' + Date.now(),
      name: newPlatformName.trim(),
      color: '#061245',
      homeUrl,
      searchUrlTemplate: normalizedUrl,
    }

    const updated = [...customPlatforms, newPlatform]
    setCustomPlatforms(updated)
    try {
      localStorage.setItem('visualfeed_custom_platforms_v1', JSON.stringify(updated))
    } catch {}

    setNewPlatformName('')
    setNewPlatformUrl('')
    setShowAddPlatform(false)
    showToast(`✓ Added ${newPlatform.name}`)
  }

  function handleDeleteCustomPlatform(id: string, name: string) {
    const updated = customPlatforms.filter((c) => c.id !== id)
    setCustomPlatforms(updated)
    try {
      localStorage.setItem('visualfeed_custom_platforms_v1', JSON.stringify(updated))
    } catch {}
    if (activeRegion === 'custom' && updated.length === 0) {
      setActiveRegion('all')
    }
    showToast(`Removed ${name}`)
  }

  function handleClearAll() {
    setQuery('')
    setAdType('')
    setIndustry('')
    setDesignStyle('')
    setTargetAudience('')
    setSense('')
    setKeywords([])
    setPillars([])
    setAiBriefPrompt('')
    setSelectedKeyword('')
    setError('')
    try {
      sessionStorage.removeItem('visualfeed_search_session_v3')
    } catch {}
  }

  async function handleGenerateKeywords(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim() && !industry && !sense && !designStyle) {
      setError('Type any keyword or pick a filter first.')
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
          sense,
        }),
      })

      const data = await res.json()
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Could not generate keywords')
      }

      if (Array.isArray(data.keywords) && data.keywords.length > 0) {
        setKeywords(data.keywords)
        setPillars(data.pillars || [])
        setAiBriefPrompt(data.aiBriefPrompt || '')
        // Keep user's own typed keyword active unless they click a generated chip
        if (!query.trim()) {
          setSelectedKeyword(data.keywords[0])
        } else {
          setSelectedKeyword('')
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  function handlePlatformClick(platform: (typeof allPlatforms)[number]) {
    if (!platform.supportsSearch && effectiveQuery) {
      navigator.clipboard?.writeText(effectiveQuery).catch(() => {})
      showToast('Keyword copied — paste in site search')
    }
  }

  function handleOpenTop4() {
    visiblePlatforms.slice(0, 4).forEach((p) => {
      window.open(p.searchUrl(effectiveQuery, { behanceSort, category: adType, useBehanceField }), '_blank')
    })
  }

  const behanceFieldMapped = adType ? BEHANCE_FIELD_MAP[adType] : undefined

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenAddSite={() => {
          setActiveTab('search')
          setShowAddPlatform(true)
        }}
      />

      {toastMessage && (
        <div className="visualfeed-toast">
          <span>{toastMessage}</span>
        </div>
      )}

      <main style={{ flex: 1, maxWidth: '1320px', width: '100%', margin: '0 auto', padding: '26px 22px 64px' }}>
        {/* Compact Brand Hero & Slogan */}
        <div style={{ textAlign: 'center', marginBottom: '24px', animation: 'fadeInUp 0.35s ease' }}>
          <h1
            style={{
              fontFamily: 'var(--font-space), Space Grotesk, sans-serif',
              fontSize: 'clamp(28px, 3.8vw, 40px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              marginBottom: '8px',
              color: '#061245',
            }}
          >
            Visual<span className="gradient-orange">Feed</span>
          </h1>

          <div
            dir="rtl"
            style={{
              fontFamily: 'var(--font-arabic), sans-serif',
              color: 'var(--text-secondary)',
              fontSize: '14.5px',
              lineHeight: 1.7,
              fontWeight: 500,
            }}
          >
            <div>صل على النبي عليه الصلاة والسلام 🤍</div>
            <div>اللهم انصر أهلنا في فلسطين 🇵🇸</div>
          </div>
        </div>

        {activeTab === 'shutterstock' ? (
          <ShutterstockStudio
            activeQuery={effectiveQuery}
            onUseInSearch={(kw) => {
              setQuery(kw)
              setSelectedKeyword('')
              setActiveTab('search')
              showToast(`Active search: "${kw}"`)
            }}
          />
        ) : (
          <>
            {/* Sleek Search Bar (Direct Search + Optional Auto-Generate) */}
            <div className="glass-card" style={{ padding: '18px 20px', marginBottom: '22px' }}>
              <form onSubmit={handleGenerateKeywords} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
                    <input
                      id="search-query-input"
                      type="text"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value)
                        setSelectedKeyword('')
                      }}
                      placeholder="Search any keyword directly — or generate smart angles..."
                      className="input-glass"
                      style={{
                        padding: query ? '12px 38px 12px 16px' : '12px 16px',
                        fontSize: '14.5px',
                      }}
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => {
                          setQuery('')
                          setSelectedKeyword('')
                        }}
                        style={{
                          position: 'absolute',
                          right: '11px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '14px',
                        }}
                        title="Clear"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowFilters((v) => !v)}
                    className="btn-secondary"
                    style={{
                      padding: '11px 15px',
                      fontSize: '13px',
                      borderColor: showFilters || activeFiltersCount > 0 ? 'rgba(253, 73, 0, 0.4)' : undefined,
                      color: showFilters || activeFiltersCount > 0 ? '#FD4900' : undefined,
                    }}
                  >
                    <span>Filters</span>
                    {activeFiltersCount > 0 && (
                      <span
                        style={{
                          background: '#FD4900',
                          color: '#fff',
                          borderRadius: '999px',
                          fontSize: '11px',
                          padding: '1px 6px',
                          fontWeight: 800,
                        }}
                      >
                        {activeFiltersCount}
                      </span>
                    )}
                  </button>

                  <button
                    id="generate-keywords-btn"
                    type="submit"
                    disabled={loading}
                    className="btn-primary"
                    style={{ padding: '11px 20px', fontSize: '13.5px' }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <span>✦ Generate Keywords</span>
                    )}
                  </button>

                  {(query || selectedKeyword || keywords.length > 0 || activeFiltersCount > 0) && (
                    <button
                      type="button"
                      onClick={handleClearAll}
                      style={{
                        padding: '11px 13px',
                        fontSize: '12.5px',
                        fontWeight: 700,
                        color: '#dc2626',
                        border: '1px solid rgba(220, 38, 38, 0.22)',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(220, 38, 38, 0.05)',
                        cursor: 'pointer',
                      }}
                    >
                      Reset
                    </button>
                  )}
                </div>

                {/* Collapsible 5 Filters */}
                {showFilters && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                      gap: '10px',
                      paddingTop: '12px',
                      borderTop: '1px solid rgba(6, 18, 69, 0.08)',
                    }}
                  >
                    <select value={adType} onChange={(e) => setAdType(e.target.value)} className="select-glass">
                      <option value="">Deliverable: All</option>
                      {CREATIVE_CATEGORIES.map((t) => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </select>

                    <select value={industry} onChange={(e) => setIndustry(e.target.value)} className="select-glass">
                      <option value="">Industry: All</option>
                      {INDUSTRIES.map((i) => (
                        <option key={i.value} value={i.value}>{i.label}</option>
                      ))}
                    </select>

                    <select value={designStyle} onChange={(e) => setDesignStyle(e.target.value)} className="select-glass">
                      <option value="">Style: All</option>
                      {DESIGN_STYLES.map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>

                    <select value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)} className="select-glass">
                      <option value="">Audience: All</option>
                      {TARGET_AUDIENCES.map((a) => (
                        <option key={a.value} value={a.value}>{a.label}</option>
                      ))}
                    </select>

                    <select value={sense} onChange={(e) => setSense(e.target.value)} className="select-glass">
                      <option value="">✦ Sense: Auto</option>
                      {SENSE_FEELINGS.map((sf) => (
                        <option key={sf.value} value={sf.value}>{sf.label}</option>
                      ))}
                    </select>
                  </div>
                )}

                {error && (
                  <div style={{ fontSize: '12.5px', color: '#dc2626', fontWeight: 600 }}>{error}</div>
                )}
              </form>

              {/* Generated Keywords Strip (Compact & Toggleable back to Direct Query) */}
              {pillars.length > 0 && (
                <div
                  style={{
                    marginTop: '16px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(6, 18, 69, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      {query.trim() && (
                        <button
                          type="button"
                          onClick={() => setSelectedKeyword('')}
                          className={`keyword-chip ${!selectedKeyword ? 'active' : ''}`}
                        >
                          <span>🔍 My Keyword: {query.trim()}</span>
                        </button>
                      )}
                    </div>

                    {aiBriefPrompt && (
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(aiBriefPrompt)
                          showToast('✓ AI Brief Prompt copied')
                        }}
                        className="btn-secondary"
                        style={{ padding: '5px 11px', fontSize: '11.5px', borderRadius: 'var(--radius-full)' }}
                      >
                        📋 Copy AI Prompt
                      </button>
                    )}
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                      gap: '10px',
                    }}
                  >
                    {pillars.map((pillar) => (
                      <div
                        key={pillar.id}
                        style={{
                          padding: '12px 14px',
                          borderRadius: 'var(--radius-md)',
                          background: 'rgba(255, 255, 255, 0.65)',
                          border: '1px solid rgba(6, 18, 69, 0.07)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span style={{ fontSize: '12px', fontWeight: 800, color: '#061245' }}>{pillar.title}</span>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: '#FD4900' }}>{pillar.arabicSubtitle}</span>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {pillar.keywords.map((kw) => {
                            const isSelected = kw === selectedKeyword
                            return (
                              <button
                                key={kw}
                                type="button"
                                onClick={() => setSelectedKeyword(isSelected ? '' : kw)}
                                className={`keyword-chip ${isSelected ? 'active' : ''}`}
                                style={{ padding: '5px 10px', fontSize: '12px' }}
                              >
                                {kw}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Region Filter Tabs + Quick Actions */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '10px',
                marginBottom: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                {REGION_TABS.map((tab) => {
                  const active = activeRegion === tab.value
                  const count =
                    tab.value === 'all'
                      ? allPlatforms.length
                      : allPlatforms.filter((p) => p.region === tab.value).length
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      onClick={() => setActiveRegion(tab.value)}
                      style={{
                        padding: '6px 13px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '12.5px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        border: active ? '1px solid #061245' : '1px solid rgba(6, 18, 69, 0.1)',
                        background: active ? '#061245' : 'rgba(255, 255, 255, 0.78)',
                        color: active ? '#ffffff' : '#061245',
                        transition: 'all 0.16s ease',
                      }}
                    >
                      {tab.label} <span style={{ opacity: 0.65, fontSize: '11px' }}>({count})</span>
                    </button>
                  )
                })}

                {customPlatforms.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveRegion('custom')}
                    style={{
                      padding: '6px 13px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: activeRegion === 'custom' ? '1px solid #FD4900' : '1px solid rgba(253, 73, 0, 0.25)',
                      background: activeRegion === 'custom' ? '#FD4900' : 'rgba(253, 73, 0, 0.08)',
                      color: activeRegion === 'custom' ? '#ffffff' : '#FD4900',
                    }}
                  >
                    ★ My Sites ({customPlatforms.length})
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                {effectiveQuery && (
                  <span
                    className="liquid-pill"
                    style={{
                      padding: '5px 12px',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#FD4900',
                      borderColor: 'rgba(253, 73, 0, 0.28)',
                    }}
                  >
                    &ldquo;{effectiveQuery}&rdquo;
                  </span>
                )}

                {effectiveQuery && (
                  <button
                    type="button"
                    onClick={handleOpenTop4}
                    className="btn-primary"
                    style={{ padding: '6px 13px', fontSize: '12px', borderRadius: 'var(--radius-full)' }}
                  >
                    ↗ Open Top 4
                  </button>
                )}
              </div>
            </div>

            {/* Clean Global Platforms Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(235px, 1fr))',
                gap: '13px',
              }}
            >
              {visiblePlatforms.map((platform) => {
                const searchLink = platform.searchUrl(effectiveQuery, {
                  behanceSort,
                  category: adType,
                  useBehanceField,
                })
                const adapted = adaptQueryForPlatform(platform.id, effectiveQuery)
                const isAdapted = Boolean(effectiveQuery && adapted !== effectiveQuery)

                return (
                  <div
                    key={platform.id}
                    className="engine-card"
                    style={{
                      padding: '15px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '12px',
                      borderRadius: 'var(--radius-lg)',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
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

                    {/* Top Row: Icon + Name + Region */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '11px',
                          backgroundColor: `${platform.color}14`,
                          border: `1px solid ${platform.color}28`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <PlatformLogo
                          id={platform.id}
                          name={platform.name}
                          domain={platform.detectDomain}
                          homeUrl={platform.homeUrl}
                          size={22}
                          color={platform.color}
                        />
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                          <span
                            style={{
                              fontWeight: 800,
                              fontSize: '14px',
                              color: '#061245',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {platform.name}
                          </span>
                          {platform.isCustom ? (
                            <button
                              type="button"
                              onClick={() => handleDeleteCustomPlatform(platform.id, platform.name)}
                              title="Remove custom site"
                              style={{
                                border: 'none',
                                background: 'none',
                                color: 'var(--text-muted)',
                                cursor: 'pointer',
                                fontSize: '12px',
                                padding: '2px 4px',
                              }}
                            >
                              ✕
                            </button>
                          ) : (
                            <span
                              style={{
                                fontSize: '10px',
                                fontWeight: 700,
                                color: 'var(--text-muted)',
                                background: 'rgba(6, 18, 69, 0.05)',
                                padding: '2px 7px',
                                borderRadius: 'var(--radius-full)',
                                flexShrink: 0,
                              }}
                            >
                              {platform.regionBadge}
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                          {platform.tag}
                        </div>
                      </div>
                    </div>

                    {/* Behance category field filter only (defaults to Most Appreciated silently) */}
                    {platform.id === 'behance' && behanceFieldMapped && (
                      <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 600, color: '#1769FF', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={useBehanceField}
                          onChange={(e) => setUseBehanceField(e.target.checked)}
                          style={{ accentColor: '#1769FF' }}
                        />
                        <span>Field: {behanceFieldMapped}</span>
                      </label>
                    )}

                    {/* Subtle auto-adapted keyword hint for editorial/cinema sites */}
                    {isAdapted && platform.id !== 'behance' && (
                      <div
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          color: '#00227C',
                          background: 'rgba(0, 34, 124, 0.06)',
                          borderRadius: '8px',
                          padding: '3px 8px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                        title={`Auto-adapted for ${platform.name}: "${adapted}"`}
                      >
                        → &ldquo;{adapted}&rdquo;
                      </div>
                    )}

                    {/* Action Button */}
                    <a
                      href={searchLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handlePlatformClick(platform)}
                      className="btn-primary"
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        fontSize: '12.5px',
                        background: effectiveQuery ? 'var(--vura-orange-gradient)' : 'var(--vura-navy-gradient)',
                        boxShadow: effectiveQuery
                          ? '0 4px 12px rgba(253, 73, 0, 0.22)'
                          : '0 4px 12px rgba(6, 18, 69, 0.15)',
                      }}
                    >
                      <span
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {!platform.supportsSearch
                          ? effectiveQuery
                            ? 'Copy & Browse'
                            : 'Browse'
                          : effectiveQuery
                            ? isAdapted
                              ? `Search "${adapted}"`
                              : 'Search'
                            : 'Open'}
                      </span>
                      <span>↗</span>
                    </a>
                  </div>
                )
              })}

              {/* Add Custom Site Card */}
              <button
                type="button"
                onClick={() => setShowAddPlatform(true)}
                style={{
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '6px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1.5px dashed rgba(6, 18, 69, 0.2)',
                  background: 'rgba(255, 255, 255, 0.45)',
                  cursor: 'pointer',
                  minHeight: '122px',
                  transition: 'all 0.2s ease',
                }}
              >
                <span style={{ fontSize: '26px', color: '#FD4900', lineHeight: 1 }}>+</span>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#061245' }}>Add Custom Site</span>
              </button>
            </div>
          </>
        )}

        {/* Add Custom Site Modal */}
        {showAddPlatform && (
          <div className="modal-overlay" onClick={() => setShowAddPlatform(false)}>
            <div
              className="glass-card"
              onClick={(e) => e.stopPropagation()}
              style={{ width: '100%', maxWidth: '400px', padding: '22px', background: 'rgba(255,255,255,0.96)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#061245' }}>Add Custom Site</h3>
                <button
                  type="button"
                  onClick={() => setShowAddPlatform(false)}
                  style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: 'var(--text-muted)' }}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddCustomPlatform} style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px', color: '#061245' }}>
                    Site Name
                  </label>
                  <input
                    required
                    type="text"
                    value={newPlatformName}
                    onChange={(e) => setNewPlatformName(e.target.value)}
                    placeholder="e.g. Mobbin"
                    className="input-glass"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px', color: '#061245' }}>
                    Search URL
                  </label>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '5px' }}>
                    Use <code>{'{query}'}</code> where your keyword should go.
                  </p>
                  <input
                    required
                    type="text"
                    value={newPlatformUrl}
                    onChange={(e) => setNewPlatformUrl(e.target.value)}
                    placeholder="example.com/search?q={query}"
                    className="input-glass"
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ padding: '11px', marginTop: '4px' }}>
                  Save Site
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
