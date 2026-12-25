import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseConfigured } from '@/lib/supabase/config'
import { Board, BoardItem } from '@/lib/types'

function normalizeEmail(raw: string | null | undefined): string {
  return (raw || '').trim().toLowerCase()
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const email = normalizeEmail(searchParams.get('email'))

    if (!email) {
      return NextResponse.json({ error: 'Sync email is required' }, { status: 400 })
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        configured: false,
        boards: [],
        message: 'Supabase not configured; using local browser storage.',
      })
    }

    const supabase = await createClient()
    const { data: boardsData, error: boardsErr } = await supabase
      .from('boards')
      .select('*, items:board_items(*)')
      .eq('owner_email', email)
      .order('updated_at', { ascending: false })

    if (boardsErr) {
      return NextResponse.json({ error: boardsErr.message }, { status: 500 })
    }

    const boards: Board[] = (boardsData || []).map((b) => ({
      ...b,
      items: Array.isArray(b.items)
        ? [...b.items].sort((a: BoardItem, bItem: BoardItem) => (a.position ?? 0) - (bItem.position ?? 0))
        : [],
    }))

    return NextResponse.json({ configured: true, boards })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch synced boards'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const email = normalizeEmail(body?.email)
    const board: Board | undefined = body?.board

    if (!email || !board) {
      return NextResponse.json({ error: 'Email and board payload are required' }, { status: 400 })
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({ configured: false, synced: false })
    }

    const supabase = await createClient()

    const { error: boardErr } = await supabase.from('boards').upsert(
      {
        id: board.id,
        owner_email: email,
        name: board.name,
        description: board.description || '',
        is_public: Boolean(board.is_public),
        public_slug: board.public_slug || null,
        created_at: board.created_at || new Date().toISOString(),
        updated_at: board.updated_at || new Date().toISOString(),
      },
      { onConflict: 'id' }
    )

    if (boardErr) {
      return NextResponse.json({ error: boardErr.message }, { status: 500 })
    }

    // Replace items for this board cleanly so reordering and deletions stay in sync
    const { error: delErr } = await supabase
      .from('board_items')
      .delete()
      .eq('board_id', board.id)

    if (delErr) {
      return NextResponse.json({ error: delErr.message }, { status: 500 })
    }

    const items = board.items || []
    if (items.length > 0) {
      const { error: itemsErr } = await supabase.from('board_items').insert(
        items.map((item, idx) => ({
          id: item.id,
          board_id: board.id,
          url: item.url || '#',
          title: item.title || 'Visual Reference',
          description: item.description || '',
          image_url: item.image_url,
          platform: item.platform || 'Web',
          platform_id: item.platform_id || 'web',
          platform_color: item.platform_color || '#ff4d00',
          position: item.position ?? idx,
          created_at: item.created_at || new Date().toISOString(),
        }))
      )

      if (itemsErr) {
        return NextResponse.json({ error: itemsErr.message }, { status: 500 })
      }
    }

    return NextResponse.json({ configured: true, synced: true })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to sync board'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const email = normalizeEmail(searchParams.get('email'))
    const boardId = searchParams.get('id')

    if (!email || !boardId) {
      return NextResponse.json({ error: 'Email and board id are required' }, { status: 400 })
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({ configured: false, deleted: false })
    }

    const supabase = await createClient()
    const { error } = await supabase
      .from('boards')
      .delete()
      .eq('id', boardId)
      .eq('owner_email', email)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ configured: true, deleted: true })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to delete synced board'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
