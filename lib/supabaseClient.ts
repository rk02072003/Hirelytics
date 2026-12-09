
import { createClient } from '@supabase/supabase-js'

// These environment variables will be provided by the user
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase URL or Anon Key is missing. Authentication will not work.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
