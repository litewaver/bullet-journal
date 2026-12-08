import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

let client = null
let configError = ''

if (supabaseUrl && !supabaseAnonKey) {
  configError = 'VITE_SUPABASE_ANON_KEY is missing from .env.local.'
} else if (!supabaseUrl && supabaseAnonKey) {
  configError = 'VITE_SUPABASE_URL is missing from .env.local.'
} else if (supabaseUrl && supabaseAnonKey) {
  try {
    const parsedUrl = new URL(supabaseUrl)
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      throw new Error()
    }
    client = createClient(supabaseUrl, supabaseAnonKey)
  } catch {
    configError = 'VITE_SUPABASE_URL must be a valid http:// or https:// project URL.'
  }
}

export const supabase = client
export const supabaseConfigError = configError
