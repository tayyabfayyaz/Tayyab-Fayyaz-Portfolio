'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  const supabase = createClient()

  // type-safe access to form data
  const data = Object.fromEntries(formData)

  const { error } = await supabase.auth.signInWithPassword({
    email: data.email as string,
    password: data.password as string,
  })

  if (error) {
    // TODO: handle error
    console.error(error)
    redirect('/login?error=Could not authenticate user')
  }

  redirect('/admin/upload')
}
