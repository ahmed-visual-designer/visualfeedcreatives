import { Board, BoardItem } from './types'

const STORAGE_KEY = 'visualfeed_boards_v1'

const DEFAULT_BOARDS: Board[] = []

export function getLocalBoards(): Board[] {
  if (typeof window === 'undefined') return DEFAULT_BOARDS
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BOARDS))
      return DEFAULT_BOARDS
    }
    return JSON.parse(raw)
  } catch (e) {
    console.error('Error reading boards from storage:', e)
    return DEFAULT_BOARDS
  }
}

export function saveLocalBoards(boards: Board[]) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(boards))
  } catch (e) {
    console.error('Error saving boards to storage:', e)
  }
}

export function getLocalBoard(id: string): Board | undefined {
  const boards = getLocalBoards()
  return boards.find((b) => b.id === id || b.public_slug === id)
}

export function createLocalBoard(name: string, description?: string): Board {
  const boards = getLocalBoards()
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
  boards.unshift(newBoard)
  saveLocalBoards(boards)
  return newBoard
}

export function deleteLocalBoard(id: string) {
  const boards = getLocalBoards()
  const filtered = boards.filter((b) => b.id !== id)
  saveLocalBoards(filtered)
}

export function addLocalItem(boardId: string, itemData: Partial<BoardItem>): BoardItem {
  const boards = getLocalBoards()
  const board = boards.find((b) => b.id === boardId)
  if (!board) throw new Error('Board not found')

  if (!board.items) board.items = []

  const newItem: BoardItem = {
    id: 'item_' + Date.now(),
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
  saveLocalBoards(boards)
  return newItem
}

export function deleteLocalItem(boardId: string, itemId: string) {
  const boards = getLocalBoards()
  const board = boards.find((b) => b.id === boardId)
  if (!board || !board.items) return

  board.items = board.items.filter((i) => i.id !== itemId)
  board.updated_at = new Date().toISOString()
  saveLocalBoards(boards)
}

export function updateLocalBoardItems(boardId: string, items: BoardItem[]) {
  const boards = getLocalBoards()
  const board = boards.find((b) => b.id === boardId)
  if (!board) return

  board.items = items
  board.updated_at = new Date().toISOString()
  saveLocalBoards(boards)
}

export function toggleLocalBoardPublic(boardId: string, isPublic: boolean): Board | undefined {
  const boards = getLocalBoards()
  const board = boards.find((b) => b.id === boardId)
  if (!board) return undefined

  board.is_public = isPublic
  board.updated_at = new Date().toISOString()
  saveLocalBoards(boards)
  return board
}
