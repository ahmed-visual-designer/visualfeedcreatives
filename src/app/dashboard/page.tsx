'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getLocalBoards, getBoardsAsync, createLocalBoard, deleteLocalBoard, subscribeBoards } from '@/lib/boardStore'
import { Board, BoardItem } from '@/lib/types'
import { getPlatformIcon } from '@/components/PlatformIcons'

function ThumbnailImage({ item }: { item: BoardItem }) {
  const [error, setError] = useState(false)

  if (error || !item.image_url) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0f172a',
          color: '#64748b',
          fontSize: '11px',
          padding: '8px',
          textAlign: 'center'
        }}
      >
        <div style={{ marginBottom: '4px' }}>
          {item.platform_id ? getPlatformIcon(item.platform_id, 20, item.platform_color) : '✦'}
        </div>
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>
          {item.title}
        </span>
      </div>
    )
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={item.image_url}
      alt={item.title}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setError(true)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
      }}
    />
  )
}

export default function DashboardPage() {
  const router = useRouter()
  const [boards, setBoards] = useState<Board[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newBoardName, setNewBoardName] = useState('')
  const [newBoardDesc, setNewBoardDesc] = useState('')
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    let isMounted = true
    getBoardsAsync().then((loaded) => {
      if (isMounted) setBoards(loaded)
    })
    const unsub = subscribeBoards((updated) => {
      if (isMounted) setBoards(updated)
    })
    return () => {
      isMounted = false
      unsub()
    }
  }, [])

  function handleCreateBoard(e: React.FormEvent) {
    e.preventDefault()
    if (!newBoardName.trim()) return

    setCreating(true)
    const board = createLocalBoard(newBoardName.trim(), newBoardDesc.trim())
    setBoards(getLocalBoards())
    setIsModalOpen(false)
    setNewBoardName('')
    setNewBoardDesc('')
    setCreating(false)
    router.push(`/board/${board.id}`)
  }

  function handleDeleteBoard(e: React.MouseEvent, id: string) {
    e.stopPropagation()
    e.preventDefault()
    if (confirm('Are you sure you want to delete this mood board?')) {
      deleteLocalBoard(id)
      setBoards(getLocalBoards())
    }
  }

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ flex: 1, maxWidth: '1360px', width: '100%', margin: '0 auto', padding: '36px 28px 80px' }}>
        {/* Header section */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '30px', fontWeight: 800, letterSpacing: '-0.02em' }}>
                My Mood Boards
              </h1>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#065f46',
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  padding: '3px 10px',
                  borderRadius: 'var(--radius-full)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                🔒 مساحة عمل خاصة ومعزولة 100%
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
              Curate, organize, and present visual directions across your creative campaigns.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <Link href="/search" className="btn-secondary" style={{ padding: '11px 22px', fontSize: '14px' }}>
              ✦ AI Multi-Search
            </Link>
            <button
              id="new-board-btn"
              onClick={() => setIsModalOpen(true)}
              className="btn-primary"
              style={{ padding: '11px 24px', fontSize: '14px' }}
            >
              + New Mood Board
            </button>
          </div>
        </div>

        {/* Boards Grid */}
        {boards.length === 0 ? (
          <div
            className="glass-card"
            style={{
              padding: '68px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '16px',
                background: 'rgba(255, 77, 0, 0.12)',
                border: '1px solid rgba(255, 77, 0, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
              }}
            >
              🎨
            </div>
            <h3 style={{ fontSize: '19px', fontWeight: 700 }}>No mood boards created yet</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '420px' }}>
              Start your first board or explore references with our 12-platform AI Search.
            </p>
            <button onClick={() => setIsModalOpen(true)} className="btn-primary" style={{ marginTop: '8px' }}>
              Create your first board
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '22px',
            }}
          >
            {boards.map((board) => {
              const itemCount = board.items?.length || 0
              const previews = board.items?.slice(0, 4) || []

              return (
                <Link
                  key={board.id}
                  href={`/board/${board.id}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div
                    className="glass-card"
                    style={{
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      cursor: 'pointer',
                      position: 'relative',
                    }}
                  >
                    {/* Thumbnail collage */}
                    <div
                      style={{
                        height: '170px',
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        marginBottom: '16px',
                        background: 'rgba(3, 8, 20, 0.6)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'grid',
                        gridTemplateColumns: previews.length > 1 ? '1fr 1fr' : '1fr',
                        gridTemplateRows: previews.length > 2 ? '1fr 1fr' : '1fr',
                        gap: '3px',
                      }}
                    >
                      {previews.length > 0 ? (
                        previews.map((item, idx) => (
                          <div
                            key={idx}
                            style={{
                              width: '100%',
                              height: '100%',
                              overflow: 'hidden',
                              backgroundColor: '#061539',
                            }}
                          >
                            <ThumbnailImage item={item} />
                          </div>
                        ))
                      ) : (
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-muted)',
                            fontSize: '13px',
                          }}
                        >
                          Empty Mood Board
                        </div>
                      )}
                    </div>

                    {/* Board Info */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
                      <div>
                        <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {board.name}
                        </h2>
                        {board.description && (
                          <p
                            style={{
                              fontSize: '13px',
                              color: 'var(--text-secondary)',
                              marginTop: '4px',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {board.description}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={(e) => handleDeleteBoard(e, board.id)}
                        className="btn-ghost"
                        style={{ padding: '6px', color: 'var(--text-muted)', borderRadius: '6px' }}
                        title="Delete board"
                      >
                        ✕
                      </button>
                    </div>

                    {/* Footer */}
                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: '14px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <span>{itemCount} {itemCount === 1 ? 'reference' : 'references'}</span>
                      {board.is_public && (
                        <span style={{ color: '#ff6b2b', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
                          ● Public Share Link
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </main>

      {/* New Board Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px', padding: '34px' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '22px', fontWeight: 800, marginBottom: '6px' }}>
              Create New Mood Board
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Enter a project title to start assembling your visual feed.
            </p>

            <form onSubmit={handleCreateBoard} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Board Name *
                </label>
                <input
                  id="modal-board-name-input"
                  type="text"
                  required
                  placeholder="e.g. Luxury Summer Campaign 2026, Fintech App Branding"
                  value={newBoardName}
                  onChange={(e) => setNewBoardName(e.target.value)}
                  className="input-glass"
                  autoFocus
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Description (Optional)
                </label>
                <textarea
                  id="modal-board-desc-input"
                  rows={3}
                  placeholder="Campaign mood, color aesthetics, or client brief..."
                  value={newBoardDesc}
                  onChange={(e) => setNewBoardDesc(e.target.value)}
                  className="input-glass"
                  style={{ resize: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn-secondary"
                  style={{ padding: '10px 20px' }}
                >
                  Cancel
                </button>
                <button
                  id="modal-create-submit-btn"
                  type="submit"
                  disabled={creating || !newBoardName.trim()}
                  className="btn-primary"
                  style={{ padding: '10px 24px' }}
                >
                  {creating ? <span className="spinner" /> : 'Create Board'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
