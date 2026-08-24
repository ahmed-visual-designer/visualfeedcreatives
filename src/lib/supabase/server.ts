import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { getSafeSupabaseConfig } from './config'

export async function createClient() {
  const cookieStore = await cookies()
  const { url, key } = getSafeSupabaseConfig()

  return createServerClient(
    url,
    key,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Ignored when called from Server Components
          }
        },
      },
    }
  )
}
