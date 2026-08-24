import { createBrowserClient } from '@supabase/ssr'
import { getSafeSupabaseConfig } from './config'

export function createClient() {
  const { url, key } = getSafeSupabaseConfig()
  return createBrowserClient(url, key)
}
