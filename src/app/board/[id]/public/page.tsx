'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Footer from '@/components/Footer'
import { getPlatformIcon } from '@/components/PlatformIcons'
import { getBoardAsync } from '@/lib/boardStore'
import { Board, BoardItem } from '@/lib/types'

function PublicCard({
  item,
  onOpenPreview,
}: {
  item: BoardItem
  onOpenPreview: (item: BoardItem) => void
}) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError] = useState(false)

  return (
    <div
      className="board-item-card"
      onClick={() => onOpenPreview(item)}
      style={{ position: 'relative' }}
    >
      {!imgError && item.image_url ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={item.image_url}
          alt={item.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            backgroundColor: '#040b1a',
            transition: 'opacity 0.3s ease',
            opacity: imgLoaded ? 1 : 0.8,
          }}
        />
      ) : (
        <div className="image-fallback-card">
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              backgroundColor: 'rgba(255, 77, 0, 0.15)',
              border: '1px solid rgba(255, 77, 0, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ff6b2b',
            }}
          >
            {item.platform_id ? getPlatformIcon(item.platform_id, 24, item.platform_color) : '✦'}
          </div>
          <div
            style={{
              fontWeight: 700,
              fontSize: '14px',
              color: '#ffffff',
              maxWidth: '90%',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {item.title}
          </div>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)' }}>
            {item.platform || 'Visual Reference'}
          </span>
        </div>
      )}

      {/* Badge */}
      <div
        style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          zIndex: 2,
          padding: '4px 10px',
          borderRadius: 'var(--radius-full)',
          fontSize: '11px',
          fontWeight: 600,
          background: 'rgba(2, 6, 18, 0.85)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${item.platform_color || 'rgba(255,255,255,0.2)'}`,
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        {item.platform_id && getPlatformIcon(item.platform_id, 14, item.platform_color)}
        <span>{item.platform}</span>
      </div>

      {/* Overlay */}
      <div className="overlay">
        <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'white', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {item.title}
        </h4>
        <span style={{ fontSize: '11px', color: '#ff6b2b', fontWeight: 600 }}>
          Inspect Preview ↗
        </span>
      </div>
    </div>
  )
}

export default function PublicBoardPage() {
  const params = useParams()
  const boardId = params.id as string

  const [board, setBoard] = useState<Board | null>(null)
  const [previewItem, setPreviewItem] = useState<BoardItem | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!boardId) return
    let isMounted = true
    getBoardAsync(boardId).then((loaded) => {
      if (isMounted) {
        setBoard(loaded || null)
        setLoading(false)
      }
    })
    return () => {
      isMounted = false
    }
  }, [boardId])

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span className="spinner" />
      </div>
    )
  }

  if (!board) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 800, marginBottom: '8px' }}>Mood Board Not Found</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
          This board might be private or may have been deleted.
        </p>
        <Link href="/" className="btn-primary">
          Return to Home
        </Link>
      </div>
    )
  }

  const items = board.items || []

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Bar */}
      <header className="apple-nav">
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            height: '66px',
            padding: '0 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: '#001f60',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(255, 77, 0, 0.3)',
              }}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  background: '#ff4d00',
                  transform: 'rotate(45deg)',
                }}
              />
            </div>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '18px', fontWeight: 800, color: '#001f60' }}>
              Visual <span className="gradient-orange">Feed</span>
            </span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', background: 'rgba(0,31,96,0.06)', padding: '3px 10px', borderRadius: 'var(--radius-full)', border: '1px solid rgba(0,31,96,0.1)', fontWeight: 600 }}>
              Curated Presentation
            </span>
          </div>

          <Link href="/register" className="btn-primary" style={{ padding: '8px 18px', fontSize: '12px' }}>
            Create Your Own Board ↗
          </Link>
        </div>
      </header>

      {/* Main Board Presentation */}
      <main style={{ flex: 1, maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '40px 28px 80px' }}>
        {/* Title */}
        <div style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(30px, 4vw, 44px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px', color: '#001f60' }}>
            {board.name}
          </h1>
          {board.description && (
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '640px', margin: '0 auto' }}>
              {board.description}
            </p>
          )}
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '14px' }}>
            {items.length} {items.length === 1 ? 'visual reference' : 'visual references'} curated
          </div>
        </div>

        {/* Gallery Grid */}
        {items.length === 0 ? (
          <div className="glass-card" style={{ padding: '56px', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)' }}>This board has no items yet.</p>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '22px',
            }}
          >
            {items.map((item) => (
              <PublicCard
                key={item.id}
                item={item}
                onOpenPreview={(i) => setPreviewItem(i)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Pop-up Preview Modal */}
      {previewItem && (
        <div className="modal-overlay" onClick={() => setPreviewItem(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '860px', overflow: 'hidden' }}
          >
            <div
              style={{
                width: '100%',
                maxHeight: '520px',
                minHeight: '280px',
                background: '#020612',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewItem.image_url}
                alt={previewItem.title}
                referrerPolicy="no-referrer"
                style={{ maxWidth: '100%', maxHeight: '520px', objectFit: 'contain' }}
              />

              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  padding: '5px 12px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '12px',
                  fontWeight: 600,
                  background: 'rgba(2, 6, 18, 0.85)',
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${previewItem.platform_color || 'rgba(255,255,255,0.2)'}`,
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                {previewItem.platform_id && getPlatformIcon(previewItem.platform_id, 16, previewItem.platform_color)}
                <span>{previewItem.platform}</span>
              </div>

              <button
                onClick={() => setPreviewItem(null)}
                className="btn-ghost"
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'rgba(2, 6, 18, 0.8)',
                  backdropFilter: 'blur(8px)',
                  borderRadius: '50%',
                  width: '34px',
                  height: '34px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '14px',
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ padding: '26px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '19px', fontWeight: 800, marginBottom: '6px' }}>
                    {previewItem.title}
                  </h3>
                  {previewItem.description && (
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {previewItem.description}
                    </p>
                  )}
                </div>

                {previewItem.url && previewItem.url !== '#' && (
                  <a
                    href={previewItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: '10px 22px', fontSize: '13px', whiteSpace: 'nowrap' }}
                  >
                    Open Original ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
