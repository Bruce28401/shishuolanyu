const DEFAULT_SUPABASE_URL = 'https://ihsghruaglrolmpnxewt.supabase.co'

const envSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()

export const SUPABASE_URL = envSupabaseUrl && envSupabaseUrl.length > 0 ? envSupabaseUrl : DEFAULT_SUPABASE_URL
