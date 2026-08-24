export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return false
  if (!url.startsWith('http://') && !url.startsWith('https://')) return false
  if (url.includes('your_supabase') || key.includes('your_supabase')) return false
  return true
}

export function getSafeSupabaseConfig() {
  const isConfigured = isSupabaseConfigured()
  const url = isConfigured
    ? process.env.NEXT_PUBLIC_SUPABASE_URL!
    : 'https://placeholder-project.supabase.co'
  const key = isConfigured
    ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.placeholder'

  return { isConfigured, url, key }
}
