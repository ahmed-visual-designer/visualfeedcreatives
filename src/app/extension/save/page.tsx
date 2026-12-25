'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { getBoardsAsync, getLocalBoards, addLocalItem, createLocalBoard } from '@/lib/boardStore'
import { Board } from '@/lib/types'

function SaveExtensionContent() {
  const searchParams = useSearchParams()
  const imageUrl = searchParams.get('imageUrl') || ''
  const pageUrl = searchParams.get('url') || ''
  const pageTitle = searchParams.get('title') || 'Visual Reference'

  const [boards, setBoards] = useState<Board[]>([])
  const [selectedBoardId, setSelectedBoardId] = useState<string>('')
  const [saving, setSaving] = useState(false)
  
  // New board state
  const [showNewBoard, setShowNewBoard] = useState(false)
  const [newBoardName, setNewBoardName] = useState('')

  useEffect(() => {
    let mounted = true
    getBoardsAsync().then((loaded) => {
      if (!mounted) return
      setBoards(loaded)
      if (loaded.length > 0) {
        setSelectedBoardId(loaded[0].id)
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedBoardId) return

    setSaving(true)
    
    // Attempt to extract platform from URL
    let platform = 'Web'
    let platformColor = '#ff4d00'
    if (pageUrl.includes('pinterest.com')) { platform = 'Pinterest'; platformColor = '#E60023'; }
    else if (pageUrl.includes('behance.net')) { platform = 'Behance'; platformColor = '#1769FF'; }
    else if (pageUrl.includes('dribbble.com')) { platform = 'Dribbble'; platformColor = '#EA4C89'; }
    else if (pageUrl.includes('unsplash.com')) { platform = 'Unsplash'; platformColor = '#000000'; }

    try {
      addLocalItem(selectedBoardId, {
        url: pageUrl,
        title: pageTitle,
        image_url: imageUrl,
        platform,
        platform_id: 'web',
        platform_color: platformColor,
      })

      // Tell extension to close
      if (typeof window !== 'undefined' && window.parent) {
        window.parent.postMessage('visualfeed-close-iframe', '*')
      }
    } catch (err) {
      console.error(err)
      setSaving(false)
    }
  }

  function handleCreateBoard(e: React.FormEvent) {
    e.preventDefault()
    if (!newBoardName.trim()) return
    const board = createLocalBoard(newBoardName.trim(), '')
    const updated = getLocalBoards()
    setBoards(updated)
    setSelectedBoardId(board.id)
    setNewBoardName('')
    setShowNewBoard(false)
  }

  return (
    <div style={{ padding: '20px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Image Preview */}
      <div style={{ 
        width: '100%', 
        height: '180px', 
        borderRadius: '12px', 
        overflow: 'hidden', 
        backgroundColor: '#020612',
        marginBottom: '20px',
        border: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {imageUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={imageUrl} alt="Preview" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
        ) : (
          <span style={{ color: 'var(--text-muted)' }}>No image found</span>
        )}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 4px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {pageTitle}
        </h3>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {pageUrl}
        </p>
      </div>

      {showNewBoard ? (
        <form onSubmit={handleCreateBoard} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          <input
            type="text"
            required
            autoFocus
            placeholder="Board name..."
            value={newBoardName}
            onChange={(e) => setNewBoardName(e.target.value)}
            className="input-glass"
            style={{ flex: 1, padding: '10px', fontSize: '13px' }}
          />
          <button type="submit" className="btn-primary" style={{ padding: '10px 14px', fontSize: '13px' }}>
            Add
          </button>
          <button type="button" onClick={() => setShowNewBoard(false)} className="btn-ghost" style={{ padding: '10px', fontSize: '13px' }}>
            ✕
          </button>
        </form>
      ) : (
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Select Board</label>
              <button type="button" onClick={() => setShowNewBoard(true)} className="btn-ghost" style={{ fontSize: '12px', color: '#ff6b2b', padding: 0 }}>
                + New Board
              </button>
            </div>
            
            {boards.length === 0 ? (
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', padding: '12px 0' }}>
                No boards yet. Create one above!
              </div>
            ) : (
              <select 
                value={selectedBoardId} 
                onChange={(e) => setSelectedBoardId(e.target.value)}
                className="input-glass"
                style={{ width: '100%', padding: '12px', fontSize: '14px', cursor: 'pointer', appearance: 'auto' }}
              >
                {boards.map(b => (
                  <option key={b.id} value={b.id} style={{ background: '#020612', color: 'white' }}>
                    {b.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <button 
            type="submit" 
            disabled={saving || !selectedBoardId} 
            className="btn-primary"
            style={{ padding: '14px', fontSize: '14px', width: '100%', marginTop: 'auto' }}
          >
            {saving ? <span className="spinner" /> : 'Save to Moodboard'}
          </button>
        </form>
      )}
    </div>
  )
}

export default function SaveExtensionPage() {
  return (
    <Suspense fallback={<div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</div>}>
      <SaveExtensionContent />
    </Suspense>
  )
}
