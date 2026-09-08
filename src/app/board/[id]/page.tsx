'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getPlatformIcon } from '@/components/PlatformIcons'
import {
  getBoardAsync,
  addLocalItem,
  deleteLocalItem,
  updateLocalBoardItems,
  toggleLocalBoardPublic,
  subscribeBoards,
  optimizeImageBlob,
  exportBoardJson,
} from '@/lib/boardStore'
import { Board, BoardItem } from '@/lib/types'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

// Sortable Item Card Component with Resilient Image Loading & Fallback
function SortableCard({
  item,
  onOpenPreview,
  onDelete,
}: {
  item: BoardItem
  onOpenPreview: (item: BoardItem) => void
  onDelete: (id: string) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: item.id })

  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError] = useState(false)

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 10 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={{ ...style, position: 'relative' }}
      className="board-item-card"
      onClick={() => onOpenPreview(item)}
    >
      {/* Background / Image with real loading & error handling */}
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
        /* Fallback Design Card when image cannot load or was blocked by hotlinking */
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

      {/* Platform Badge */}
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
          background: 'rgba(2, 6, 18, 0.82)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${item.platform_color || 'rgba(255,255,255,0.2)'}`,
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        {item.platform_id && (
          <span style={{ display: 'inline-flex', alignItems: 'center' }}>
            {getPlatformIcon(item.platform_id, 14, item.platform_color)}
          </span>
        )}
        <span>{item.platform}</span>
      </div>

      {/* Drag Handle & Delete */}
      <div
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          zIndex: 3,
          display: 'flex',
          gap: '6px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          {...attributes}
          {...listeners}
          className="btn-ghost"
          style={{
            padding: '4px 8px',
            background: 'rgba(2, 6, 18, 0.75)',
            backdropFilter: 'blur(6px)',
            borderRadius: '6px',
            color: '#ffffff',
            cursor: 'grab',
            fontSize: '12px',
          }}
          title="Drag to reorder"
        >
          ⋮⋮
        </button>

        <button
          onClick={() => onDelete(item.id)}
          className="btn-ghost"
          style={{
            padding: '4px 8px',
            background: 'rgba(2, 6, 18, 0.75)',
            backdropFilter: 'blur(6px)',
            borderRadius: '6px',
            color: '#f87171',
            fontSize: '12px',
          }}
          title="Remove reference"
        >
          ✕
        </button>
      </div>

      {/* Hover Overlay */}
      <div className="overlay">
        <h4
          style={{
            fontSize: '13px',
            fontWeight: 600,
            color: 'white',
            marginBottom: '4px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {item.title}
        </h4>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)' }}>
            Click to expand
          </span>
          <span style={{ fontSize: '11px', color: '#ff6b2b', fontWeight: 600 }}>
            Inspect ↗
          </span>
        </div>
      </div>
    </div>
  )
}

export default function BoardDetailPage() {
  const params = useParams()
  const router = useRouter()
  const boardId = params.id as string

  const [board, setBoard] = useState<Board | null>(null)
  const [items, setItems] = useState<BoardItem[]>([])
  const [inputUrl, setInputUrl] = useState('')
  const [customImageUrl, setCustomImageUrl] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [addingItem, setAddingItem] = useState(false)
  const [addError, setAddError] = useState('')

  // Drag & drop file / web image overlay state
  const [isDraggingOver, setIsDraggingOver] = useState(false)
  const dragCounter = useRef(0)

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev))
    }, 3500)
  }, [])

  // Pop-up preview state
  const [previewItem, setPreviewItem] = useState<BoardItem | null>(null)

  // Share state
  const [shareCopied, setShareCopied] = useState(false)
  const [shareModalOpen, setShareModalOpen] = useState(false)

  // FAB state
  const [fabModalOpen, setFabModalOpen] = useState(false)

  // Drag and drop sensors for sorting
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const refreshBoard = useCallback(async () => {
    if (!boardId) return
    const loaded = await getBoardAsync(boardId)
    if (loaded) {
      setBoard(loaded)
      setItems(loaded.items || [])
    }
  }, [boardId])

  useEffect(() => {
    if (!boardId) return
    let isMounted = true
    getBoardAsync(boardId).then((loaded) => {
      if (!isMounted) return
      if (loaded) {
        setBoard(loaded)
        setItems(loaded.items || [])
      } else {
        router.push('/dashboard')
      }
    })

    const unsubscribe = subscribeBoards(() => {
      if (isMounted) refreshBoard()
    })

    return () => {
      isMounted = false
      unsubscribe()
    }
  }, [boardId, router, refreshBoard])

  // Helper to add direct base64 or url item
  const handleAddDirectItem = useCallback(
    (itemData: Partial<BoardItem>, successMsg?: string) => {
      if (!boardId) return
      addLocalItem(boardId, itemData)
      refreshBoard()
      if (successMsg) showToast(successMsg)
    },
    [boardId, refreshBoard, showToast]
  )

  // Global Clipboard Paste Handler (Cmd+V / Ctrl+V)
  useEffect(() => {
    async function handlePaste(e: ClipboardEvent) {
      const activeEl = document.activeElement
      const isInputFocused =
        activeEl?.tagName === 'INPUT' || activeEl?.tagName === 'TEXTAREA'

      // 1. Check if paste contains HTML with an <img> tag (e.g. copied from Pinterest, Behance, Google Images, or any website)
      const htmlText = e.clipboardData?.getData('text/html')
      if (htmlText) {
        const imgMatch = htmlText.match(/<img[^>]+src=["']([^"']+)["']/i)
        if (imgMatch && imgMatch[1]) {
          const imgSrc = imgMatch[1]
          if (imgSrc.startsWith('http://') || imgSrc.startsWith('https://')) {
            e.preventDefault()
            try {
              const hostname = new URL(imgSrc).hostname.replace('www.', '')
              handleAddDirectItem(
                {
                  url: imgSrc,
                  title: `Reference from ${hostname}`,
                  description: 'Pasted directly from web image',
                  image_url: imgSrc,
                  platform: hostname.includes('pinimg') || hostname.includes('pinterest') ? 'Pinterest' : 'Web Image',
                  platform_id: 'web',
                  platform_color: '#ff4d00',
                },
                '✨ High-res image added from web clipboard!'
              )
              return
            } catch {}
          }
        }
      }

      // 2. Check if paste contains an Image Blob (e.g. screenshot taken by user)
      const items = e.clipboardData?.items
      if (items) {
        for (let i = 0; i < items.length; i++) {
          const item = items[i]
          if (item.type.indexOf('image') !== -1) {
            e.preventDefault()
            const file = item.getAsFile()
            if (file) {
              const optimized = await optimizeImageBlob(file)
              const timeStr = new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })
              handleAddDirectItem(
                {
                  url: '#',
                  title: `Screenshot ${timeStr}`,
                  description: 'Pasted from clipboard screenshot',
                  image_url: optimized,
                  platform: 'Screenshot',
                  platform_id: 'web',
                  platform_color: '#ff4d00',
                },
                '📸 Screenshot added to moodboard!'
              )
              return
            }
          }
        }
      }

      // 3. Check if paste is a URL string and user is NOT typing in an input
      if (!isInputFocused) {
        const text = e.clipboardData?.getData('text')?.trim()
        if (text && (text.startsWith('http://') || text.startsWith('https://') || text.startsWith('data:image/'))) {
          e.preventDefault()
          if (text.startsWith('data:image/')) {
            handleAddDirectItem(
              {
                url: '#',
                title: 'Pasted Image Reference',
                description: 'Pasted direct image',
                image_url: text,
                platform: 'Pasted Image',
                platform_id: 'web',
                platform_color: '#ff4d00',
              },
              '✨ Image added to moodboard!'
            )
            return
          }

          // Check if it is a direct image URL by extension
          const isDirectImage = /\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$/i.test(text)
          if (isDirectImage) {
            try {
              const hostname = new URL(text).hostname.replace('www.', '')
              handleAddDirectItem(
                {
                  url: text,
                  title: `Image from ${hostname}`,
                  description: 'Direct image link',
                  image_url: text,
                  platform: 'Web Image',
                  platform_id: 'web',
                  platform_color: '#ff4d00',
                },
                '🖼️ Direct image added to moodboard!'
              )
              return
            } catch {}
          }

          showToast('⏳ Extracting preview from pasted URL...')
          try {
            const res = await fetch('/api/preview', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ url: text }),
            })
            const data = await res.json()
            if (res.ok) {
              handleAddDirectItem(
                {
                  url: text,
                  title: data.title || 'Visual Reference',
                  description: data.description || '',
                  image_url: data.imageUrl,
                  platform: data.platform || 'Web',
                  platform_id: data.platformId,
                  platform_color: data.platformColor,
                },
                '🎉 Reference added from pasted URL!'
              )
            }
          } catch {
            showToast('⚠️ Could not extract link automatically.')
          }
        }
      }
    }

    window.addEventListener('paste', handlePaste)
    return () => window.removeEventListener('paste', handlePaste)
  }, [handleAddDirectItem, showToast])

  // Drag & Drop handlers for dropping images / URLs anywhere onto the moodboard
  useEffect(() => {
    function handleDragEnter(e: DragEvent) {
      e.preventDefault()
      dragCounter.current += 1
      if (e.dataTransfer && e.dataTransfer.types.length > 0) {
        setIsDraggingOver(true)
      }
    }

    function handleDragLeave(e: DragEvent) {
      e.preventDefault()
      dragCounter.current -= 1
      if (dragCounter.current <= 0) {
        setIsDraggingOver(false)
        dragCounter.current = 0
      }
    }

    function handleDragOver(e: DragEvent) {
      e.preventDefault()
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'copy'
      }
    }

    async function handleDrop(e: DragEvent) {
      e.preventDefault()
      setIsDraggingOver(false)
      dragCounter.current = 0

      // Case A: Image files dropped from Desktop / Finder
      if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
        const files = Array.from(e.dataTransfer.files)
        const imageFiles = files.filter((f) => f.type.startsWith('image/'))

        for (const file of imageFiles) {
          const optimized = await optimizeImageBlob(file)
          const cleanName = file.name.replace(/\.[^/.]+$/, '')
          handleAddDirectItem(
            {
              url: '#',
              title: cleanName || 'Dropped Image',
              description: `Local file: ${file.name}`,
              image_url: optimized,
              platform: 'Local File',
              platform_id: 'web',
              platform_color: '#ff4d00',
            },
            `📥 Added "${cleanName}" to moodboard!`
          )
        }
        return
      }

      // Case B: Web Image or URL dragged from another browser tab
      const htmlData = e.dataTransfer?.getData('text/html') || ''
      const uriList = e.dataTransfer?.getData('text/uri-list') || ''
      const plainText = e.dataTransfer?.getData('text/plain') || ''

      // Check if dropped HTML has <img src="...">
      let extractedImgUrl = ''
      if (htmlData) {
        const imgMatch = htmlData.match(/<img[^>]+src=["']([^"']+)["']/i)
        if (imgMatch && imgMatch[1]) {
          extractedImgUrl = imgMatch[1]
        }
      }

      const targetUrl = extractedImgUrl || uriList || plainText

      if (targetUrl && (targetUrl.startsWith('http://') || targetUrl.startsWith('https://') || targetUrl.startsWith('data:image/'))) {
        if (targetUrl.startsWith('data:image/')) {
          handleAddDirectItem(
            {
              url: '#',
              title: 'Dropped Web Image',
              description: 'Image dropped from browser',
              image_url: targetUrl,
              platform: 'Web Image',
              platform_id: 'web',
              platform_color: '#ff4d00',
            },
            '🖼️ Image added to moodboard!'
          )
          return
        }

        showToast('⏳ Processing dropped reference...')
        try {
          const res = await fetch('/api/preview', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: targetUrl }),
          })
          const data = await res.json()
          if (res.ok) {
            handleAddDirectItem(
              {
                url: targetUrl,
                title: data.title || 'Visual Reference',
                description: data.description || '',
                image_url: data.imageUrl,
                platform: data.platform || 'Web',
                platform_id: data.platformId,
                platform_color: data.platformColor,
              },
              '🎉 Added dropped image to moodboard!'
            )
          }
        } catch {
          showToast('⚠️ Could not process dropped link.')
        }
      }
    }

    window.addEventListener('dragenter', handleDragEnter)
    window.addEventListener('dragleave', handleDragLeave)
    window.addEventListener('dragover', handleDragOver)
    window.addEventListener('drop', handleDrop)

    return () => {
      window.removeEventListener('dragenter', handleDragEnter)
      window.removeEventListener('dragleave', handleDragLeave)
      window.removeEventListener('dragover', handleDragOver)
      window.removeEventListener('drop', handleDrop)
    }
  }, [handleAddDirectItem, showToast])

  async function handleAddItem(e: React.FormEvent) {
    e.preventDefault()
    if (!inputUrl.trim()) return

    setAddingItem(true)
    setAddError('')

    try {
      // Fetch metadata and real image from /api/preview
      const res = await fetch('/api/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: inputUrl.trim() }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to extract image and preview')
      }

      // Use custom image URL if user provided one, otherwise use extracted image
      const finalImageUrl = customImageUrl.trim() || data.imageUrl

      addLocalItem(boardId, {
        url: inputUrl.trim(),
        title: data.title || 'Visual Reference',
        description: data.description || '',
        image_url: finalImageUrl,
        platform: data.platform || 'Web',
        platform_id: data.platformId,
        platform_color: data.platformColor,
      })

      refreshBoard()
      setInputUrl('')
      setCustomImageUrl('')
      setShowAdvanced(false)
      setFabModalOpen(false)
      showToast('✓ Reference added to moodboard!')
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Could not fetch image automatically. You can paste a direct image URL.'
      setAddError(msg)
    } finally {
      setAddingItem(false)
    }
  }

  function handleDeleteItem(itemId: string) {
    deleteLocalItem(boardId, itemId)
    refreshBoard()
    if (previewItem?.id === itemId) {
      setPreviewItem(null)
    }
    showToast('Item deleted')
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = items.findIndex((i) => i.id === active.id)
      const newIndex = items.findIndex((i) => i.id === over.id)
      const newItems = arrayMove(items, oldIndex, newIndex).map((item, idx) => ({
        ...item,
        position: idx,
      }))
      setItems(newItems)
      updateLocalBoardItems(boardId, newItems)
    }
  }

  function handleTogglePublic() {
    if (!board) return
    const updated = toggleLocalBoardPublic(board.id, !board.is_public)
    if (updated) {
      setBoard({ ...updated })
    }
  }

  function handleCopyShareLink() {
    if (typeof window === 'undefined' || !board) return
    const url = `${window.location.origin}/board/${board.id}/public`
    navigator.clipboard.writeText(url)
    setShareCopied(true)
    showToast('Share link copied to clipboard!')
    setTimeout(() => setShareCopied(false), 2500)
  }

  if (!board) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span className="spinner" />
      </div>
    )
  }

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      {/* Fullscreen Drag & Drop Dropzone Overlay */}
      {isDraggingOver && (
        <div className="drag-drop-overlay">
          <div className="drag-drop-box">
            <div style={{ fontSize: '48px' }}>📂</div>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '24px', fontWeight: 800, color: '#001f60' }}>
              Drop Image to Add to Moodboard
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '380px' }}>
              Release your image file or dragged browser link to instantly add it to this board.
            </p>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="visualfeed-toast">
          <span>{toastMessage}</span>
        </div>
      )}

      <main style={{ flex: 1, maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '36px 28px 80px' }}>
        {/* Board Top Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Link href="/dashboard" style={{ fontSize: '13px', color: 'var(--text-muted)', textDecoration: 'none' }}>
                ← My Mood Boards
              </Link>
              <span style={{ color: 'var(--text-muted)' }}>/</span>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{board.name}</span>
            </div>
            <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '30px', fontWeight: 800 }}>
              {board.name}
            </h1>
            {board.description && (
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '2px' }}>
                {board.description}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link href="/search" className="btn-secondary" style={{ padding: '10px 18px', fontSize: '13px' }}>
              ✦ AI Multi-Search
            </Link>

            <button
              id="share-board-btn"
              onClick={() => setShareModalOpen(true)}
              className="btn-primary"
              style={{ padding: '10px 20px', fontSize: '13px' }}
            >
              🔗 Share Board
            </button>
          </div>
        </div>

        {/* Add Item URL Bar & Quick Dropzone Helper */}
        <div className="glass-card" style={{ padding: '22px 26px', marginBottom: '36px' }}>
          <form onSubmit={handleAddItem} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <input
                id="reference-url-input"
                type="url"
                required
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="Paste reference link from Pinterest, Behance, Yandex, Dribbble, Unsplash, or direct image..."
                className="input-glass"
                style={{ flex: 1, minWidth: '280px', fontSize: '14px' }}
              />
              <button
                id="add-reference-btn"
                type="submit"
                disabled={addingItem || !inputUrl.trim()}
                className="btn-primary"
                style={{ padding: '12px 24px', fontSize: '14px', minWidth: '170px' }}
              >
                {addingItem ? (
                  <>
                    <span className="spinner" />
                    <span>Fetching Image...</span>
                  </>
                ) : (
                  '+ Add to Board'
                )}
              </button>
            </div>

            {/* Quick tips & Expandable Advanced Image URL */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="btn-ghost"
                  style={{ fontSize: '12px', padding: '4px 8px', color: 'var(--text-muted)' }}
                >
                  {showAdvanced ? '− Hide custom image URL' : '+ Custom image URL (Optional)'}
                </button>

                <span style={{ fontSize: '11px', color: 'var(--vura-orange)', background: 'rgba(255,77,0,0.08)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                  💡 Tip: Drag & drop images or press Cmd+V to paste screenshots directly!
                </span>
              </div>

              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {items.length} {items.length === 1 ? 'reference' : 'references'} curated
              </span>
            </div>

            {showAdvanced && (
              <div style={{ paddingTop: '8px' }}>
                <input
                  type="url"
                  value={customImageUrl}
                  onChange={(e) => setCustomImageUrl(e.target.value)}
                  placeholder="Direct image link (jpg / png / webp) if you want to override..."
                  className="input-glass"
                  style={{ fontSize: '13px', padding: '10px 14px' }}
                />
              </div>
            )}
          </form>

          {addError && (
            <div style={{ marginTop: '12px', color: '#fca5a5', fontSize: '13px' }}>
              {addError}
            </div>
          )}
        </div>

        {/* Items Grid with DnD */}
        {items.length === 0 ? (
          <div
            className="glass-card"
            style={{
              padding: '68px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'rgba(255, 77, 0, 0.12)',
                border: '1px solid rgba(255, 77, 0, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
              }}
            >
              🖼️
            </div>
            <h3 style={{ fontSize: '19px', fontWeight: 700 }}>This mood board is empty</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', maxWidth: '460px' }}>
              Drag and drop an image from your desktop, paste a screenshot with <kbd style={{ background: 'rgba(0,31,96,0.1)', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>Cmd+V</kbd>, or paste any reference URL above.
            </p>
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={items.map((i) => i.id)} strategy={rectSortingStrategy}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '22px',
                }}
              >
                {items.map((item) => (
                  <SortableCard
                    key={item.id}
                    item={item}
                    onOpenPreview={(i) => setPreviewItem(i)}
                    onDelete={handleDeleteItem}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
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
            {/* Modal Image Area */}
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

              {/* Platform Badge overlay */}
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

              {/* Close Button */}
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

            {/* Modal Body */}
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

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid rgba(0, 31, 96, 0.08)', fontSize: '12px', color: 'var(--text-muted)' }}>
                <span style={{ maxWidth: '440px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {previewItem.url !== '#' ? previewItem.url : 'Direct Upload'}
                </span>

                <button
                  onClick={() => handleDeleteItem(previewItem.id)}
                  style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: 600 }}
                >
                  Delete from board
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Board Modal */}
      {shareModalOpen && (
        <div className="modal-overlay" onClick={() => setShareModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px', padding: '34px' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '22px', fontWeight: 800, marginBottom: '8px' }}>
              Share &ldquo;{board.name}&rdquo;
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Anyone with this link can view this curated mood board in a clean presentation layout.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'rgba(0, 31, 96, 0.03)', border: '1px solid rgba(0, 31, 96, 0.08)', borderRadius: 'var(--radius-md)', marginBottom: '20px' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px', color: '#001f60' }}>Public Link</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  {board.is_public ? 'Board is public and shareable' : 'Board is currently private'}
                </div>
              </div>

              <button
                onClick={handleTogglePublic}
                className={board.is_public ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '7px 16px', fontSize: '12px' }}
              >
                {board.is_public ? 'Enabled ✓' : 'Enable Link'}
              </button>
            </div>

            {board.is_public && (
              <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                <input
                  type="text"
                  readOnly
                  value={typeof window !== 'undefined' ? `${window.location.origin}/board/${board.id}/public` : ''}
                  className="input-glass"
                  style={{ fontSize: '13px', padding: '10px 14px' }}
                />
                <button
                  id="copy-share-url-btn"
                  onClick={handleCopyShareLink}
                  className="btn-secondary"
                  style={{ padding: '10px 18px', fontSize: '13px', whiteSpace: 'nowrap' }}
                >
                  {shareCopied ? 'Copied! ✓' : 'Copy'}
                </button>
              </div>
            )}

            {/* Privacy Guarantee Box */}
            <div style={{ padding: '14px 16px', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: 'var(--radius-md)', marginBottom: '20px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <span style={{ fontSize: '18px' }}>🔒</span>
              <div style={{ fontSize: '12px', color: '#065f46', lineHeight: 1.5 }}>
                <strong>خصوصية تامة وشغل معزول:</strong> هذا المود بورد محفوظ محلياً على جهازك فقط. إرسال رابط الموقع الرئيسي لأي شخص يفتح له مساحة جديدة نظيفة تماماً ولن يرى عملك إطلاقاً.
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
              <button
                type="button"
                onClick={() => {
                  exportBoardJson(board.id)
                  showToast('📥 تم تصدير نسخة احتياطية من المود بورد!')
                }}
                className="btn-ghost"
                style={{ fontSize: '12px', color: '#001f60', padding: '8px 14px', border: '1px solid rgba(0,31,96,0.15)', borderRadius: 'var(--radius-md)' }}
              >
                📥 Export Backup (JSON)
              </button>
              <button
                onClick={() => setShareModalOpen(false)}
                className="btn-secondary"
                style={{ padding: '8px 20px' }}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button (+) */}
      <button
        onClick={() => setFabModalOpen(true)}
        style={{
          position: 'fixed',
          bottom: '40px',
          right: '40px',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          backgroundColor: '#ff6b2b',
          color: 'white',
          fontSize: '36px',
          fontWeight: 400,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 30px rgba(255, 107, 43, 0.4)',
          border: 'none',
          cursor: 'pointer',
          zIndex: 50,
          transition: 'transform 0.2s, box-shadow 0.2s',
          lineHeight: 1,
          paddingBottom: '6px' // optical center
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)'
          e.currentTarget.style.boxShadow = '0 12px 40px rgba(255, 107, 43, 0.5)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)'
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(255, 107, 43, 0.4)'
        }}
        title="Add Website to Board"
      >
        +
      </button>

      {/* FAB Add Item Modal */}
      {fabModalOpen && (
        <div className="modal-overlay" onClick={() => setFabModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '540px', padding: '34px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '24px', fontWeight: 800, marginBottom: '6px' }}>
                  Add to Moodboard
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                  Paste a link to any website or image.
                </p>
              </div>
              <button
                onClick={() => setFabModalOpen(false)}
                className="btn-ghost"
                style={{ padding: '6px', fontSize: '14px', color: 'var(--text-muted)' }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddItem} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Reference URL *
                </label>
                <input
                  type="url"
                  required
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="input-glass"
                  style={{ width: '100%', fontSize: '14px' }}
                  autoFocus
                />
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="btn-ghost"
                  style={{ fontSize: '12px', padding: '4px 8px', color: 'var(--text-muted)', marginBottom: '8px' }}
                >
                  {showAdvanced ? '− Hide custom image URL' : '+ Custom image URL (Optional)'}
                </button>
                {showAdvanced && (
                  <input
                    type="url"
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    placeholder="Direct image link (jpg / png / webp)..."
                    className="input-glass"
                    style={{ width: '100%', fontSize: '13px', padding: '10px 14px' }}
                  />
                )}
              </div>

              {addError && (
                <div style={{ color: '#fca5a5', fontSize: '13px' }}>
                  {addError}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
                <button
                  type="submit"
                  disabled={addingItem || !inputUrl.trim()}
                  className="btn-primary"
                  style={{ padding: '12px 28px', fontSize: '14px' }}
                >
                  {addingItem ? <span className="spinner" /> : 'Save to Board'}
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
