'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseConfigured } from '@/lib/supabase/config'

export async function login(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: 'Please enter both email and password' }
  }

  // If Supabase is configured, use Supabase Auth
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient()
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        return { error: error.message }
      }
    } catch (err: unknown) {
      return { error: (err instanceof Error ? err.message : null) || 'Authentication failed' }
    }
  } else {
    // Seamless local demo session mode
    const cookieStore = await cookies()
    cookieStore.set('visualfeed_session', email, {
      path: '/',
      httpOnly: false,
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function register(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: 'Please enter both email and password' }
  }

  if (password.length < 6) {
    return { error: 'Password must be at least 6 characters' }
  }

  // If Supabase is configured, use Supabase Auth
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient()
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) {
        return { error: error.message }
      }
    } catch (err: unknown) {
      return { error: (err instanceof Error ? err.message : null) || 'Registration failed' }
    }
  } else {
    // Seamless local demo session mode
    const cookieStore = await cookies()
    cookieStore.set('visualfeed_session', email, {
      path: '/',
      httpOnly: false,
      maxAge: 60 * 60 * 24 * 7,
    })
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function loginWithGoogle() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/callback`,
      },
    })

    if (error) {
      return { error: error.message }
    }

    if (data.url) {
      redirect(data.url)
    }
  } else {
    // In demo mode, sign in with demo google account
    const cookieStore = await cookies()
    cookieStore.set('visualfeed_session', 'creative.director@gmail.com', {
      path: '/',
      httpOnly: false,
      maxAge: 60 * 60 * 24 * 7,
    })
    revalidatePath('/', 'layout')
    redirect('/dashboard')
  }
}

export async function logout() {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient()
      await supabase.auth.signOut()
    } catch (e) {
      console.warn('Signout error:', e)
    }
  }

  const cookieStore = await cookies()
  cookieStore.delete('visualfeed_session')

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function getCurrentUserEmail(): Promise<string | null> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient()
      const { data } = await supabase.auth.getUser()
      if (data?.user?.email) return data.user.email
    } catch {
      // fallback
    }
  }

  const cookieStore = await cookies()
  const demoEmail = cookieStore.get('visualfeed_session')?.value
  return demoEmail || null
}
