import { Board, BoardItem } from './types'

const STORAGE_KEY = 'visualfeed_boards_v1'
const DB_NAME = 'visualfeed_indexeddb_v1'
const DB_VERSION = 1
const STORE_NAME = 'boards'

let inMemoryBoards: Board[] = []
let isDbInitialized = false

// Seed in-memory cache from localStorage on initial script evaluation
if (typeof window !== 'undefined') {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      inMemoryBoards = JSON.parse(raw)
    }
  } catch (e) {
    console.warn('Could not seed in-memory boards from localStorage:', e)
  }
}

// Open IndexedDB connection
function getDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      return reject(new Error('IndexedDB is not supported'))
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION)

    req.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }

    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

// Broadcast event to notify UI components
function notifyBoardsChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('visualfeed_boards_updated', { detail: inMemoryBoards }))
  }
}

// Asynchronously persist single board or all boards to IndexedDB
async function persistBoardToDB(board: Board): Promise<void> {
  try {
    const db = await getDB()
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    store.put(board)
    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch (err) {
    console.warn('Error persisting board to IndexedDB:', err)
  }
}

async function removeBoardFromDB(id: string): Promise<void> {
  try {
    const db = await getDB()
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    store.delete(id)
    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch (err) {
    console.warn('Error removing board from IndexedDB:', err)
  }
}

// Fallback backup to localStorage (safely ignoring QuotaExceededError)
function syncBackupToLocalStorage(boards: Board[]) {
  if (typeof window === 'undefined') return
  try {
    // Only store metadata without huge base64 strings to keep localStorage healthy
    const sanitized = boards.map((b) => ({
      ...b,
      items: (b.items || []).map((item) => ({
        ...item,
        image_url: item.image_url.startsWith('data:image/') ? '[stored_in_indexeddb]' : item.image_url,
      })),
    }))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized))
  } catch {
    // QuotaExceededError is expected for large boards; IndexedDB holds the true full data
  }
}

// Initialize and migrate any existing localStorage data to IndexedDB
export async function initBoardStore(): Promise<Board[]> {
  if (typeof window === 'undefined') return inMemoryBoards
  if (isDbInitialized) return inMemoryBoards

  try {
    const db = await getDB()
    const tx = db.transaction(STORE_NAME, 'readonly')
    const store = tx.objectStore(STORE_NAME)
    const req = store.getAll()

    const dbBoards: Board[] = await new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result || [])
      req.onerror = () => reject(req.error)
    })

    if (dbBoards && dbBoards.length > 0) {
      inMemoryBoards = dbBoards
    } else if (inMemoryBoards.length > 0) {
      // Migrate from localStorage to IndexedDB
      const writeTx = db.transaction(STORE_NAME, 'readwrite')
      const writeStore = writeTx.objectStore(STORE_NAME)
      for (const b of inMemoryBoards) {
        writeStore.put(b)
      }
      await new Promise<void>((resolve, reject) => {
        writeTx.oncomplete = () => resolve()
        writeTx.onerror = () => reject(writeTx.error)
      })
    }

    isDbInitialized = true
    notifyBoardsChanged()
    return inMemoryBoards
  } catch (err) {
    console.warn('IndexedDB initialization failed, falling back to in-memory:', err)
    isDbInitialized = true
    return inMemoryBoards
  }
}

// Auto-run init in browser
if (typeof window !== 'undefined') {
  initBoardStore().catch(console.warn)
}

export function subscribeBoards(callback: (boards: Board[]) => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const handler = () => callback([...inMemoryBoards])
  window.addEventListener('visualfeed_boards_updated', handler)
  return () => window.removeEventListener('visualfeed_boards_updated', handler)
}

export function getLocalBoards(): Board[] {
  return inMemoryBoards
}

export async function getBoardsAsync(): Promise<Board[]> {
  await initBoardStore()
  return inMemoryBoards
}

export function getLocalBoard(id: string): Board | undefined {
  return inMemoryBoards.find((b) => b.id === id || b.public_slug === id)
}

export async function getBoardAsync(id: string): Promise<Board | undefined> {
  await initBoardStore()
  return getLocalBoard(id)
}

export function saveLocalBoards(boards: Board[]) {
  inMemoryBoards = boards
  syncBackupToLocalStorage(boards)
  notifyBoardsChanged()
  if (typeof window !== 'undefined') {
    getDB()
      .then((db) => {
        const tx = db.transaction(STORE_NAME, 'readwrite')
        const store = tx.objectStore(STORE_NAME)
        store.clear()
        for (const b of boards) {
          store.put(b)
        }
      })
      .catch((err) => console.warn('Error saving boards to IndexedDB:', err))
  }
}

export function createLocalBoard(name: string, description?: string): Board {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'board'
  const newBoard: Board = {
    id: 'board_' + Date.now(),
    name,
    description: description || '',
    is_public: false,
    public_slug: `${slug}-${Math.random().toString(36).substring(2, 7)}`,
    items: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  inMemoryBoards.unshift(newBoard)
  persistBoardToDB(newBoard)
  syncBackupToLocalStorage(inMemoryBoards)
  notifyBoardsChanged()
  return newBoard
}

export function deleteLocalBoard(id: string) {
  inMemoryBoards = inMemoryBoards.filter((b) => b.id !== id)
  removeBoardFromDB(id)
  syncBackupToLocalStorage(inMemoryBoards)
  notifyBoardsChanged()
}

export function addLocalItem(boardId: string, itemData: Partial<BoardItem>): BoardItem {
  const board = inMemoryBoards.find((b) => b.id === boardId)
  if (!board) throw new Error('Board not found')

  if (!board.items) board.items = []

  const newItem: BoardItem = {
    id: 'item_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
    board_id: boardId,
    url: itemData.url || '',
    title: itemData.title || 'Untitled Reference',
    description: itemData.description || '',
    image_url: itemData.image_url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    platform: itemData.platform || 'Web',
    platform_id: itemData.platform_id || 'web',
    platform_color: itemData.platform_color || '#4f8ef7',
    position: board.items.length,
    created_at: new Date().toISOString(),
  }

  board.items.push(newItem)
  board.updated_at = new Date().toISOString()

  persistBoardToDB(board)
  syncBackupToLocalStorage(inMemoryBoards)
  notifyBoardsChanged()
  return newItem
}

export function deleteLocalItem(boardId: string, itemId: string) {
  const board = inMemoryBoards.find((b) => b.id === boardId)
  if (!board || !board.items) return

  board.items = board.items.filter((i) => i.id !== itemId)
  board.updated_at = new Date().toISOString()

  persistBoardToDB(board)
  syncBackupToLocalStorage(inMemoryBoards)
  notifyBoardsChanged()
}

export function updateLocalBoardItems(boardId: string, items: BoardItem[]) {
  const board = inMemoryBoards.find((b) => b.id === boardId)
  if (!board) return

  board.items = items
  board.updated_at = new Date().toISOString()

  persistBoardToDB(board)
  syncBackupToLocalStorage(inMemoryBoards)
  notifyBoardsChanged()
}

export function toggleLocalBoardPublic(boardId: string, isPublic: boolean): Board | undefined {
  const board = inMemoryBoards.find((b) => b.id === boardId)
  if (!board) return undefined

  board.is_public = isPublic
  board.updated_at = new Date().toISOString()

  persistBoardToDB(board)
  syncBackupToLocalStorage(inMemoryBoards)
  notifyBoardsChanged()
  return board
}

// Compress and optimize raw image blobs (screenshots)
export async function optimizeImageBlob(blob: Blob, maxDim = 1920, quality = 0.85): Promise<string> {
  return new Promise((resolve) => {
    if (blob.type === 'image/svg+xml' || blob.type === 'image/gif') {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.readAsDataURL(blob)
      return
    }

    const img = new Image()
    const url = URL.createObjectURL(blob)
    img.onload = () => {
      URL.revokeObjectURL(url)
      let { width, height } = img
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width)
          width = maxDim
        } else {
          width = Math.round((width * maxDim) / height)
          height = maxDim
        }
      }
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height)
        const webp = canvas.toDataURL('image/webp', quality)
        resolve(webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/jpeg', quality))
      } else {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as string)
        reader.readAsDataURL(blob)
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.readAsDataURL(blob)
    }
    img.src = url
  })
}

// Export Board as JSON file
export function exportBoardJson(boardId: string): void {
  const board = getLocalBoard(boardId)
  if (!board || typeof window === 'undefined') return
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(board, null, 2))
  const dlAnchor = document.createElement('a')
  dlAnchor.setAttribute('href', dataStr)
  dlAnchor.setAttribute('download', `${board.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_moodboard.json`)
  dlAnchor.click()
  dlAnchor.remove()
}
