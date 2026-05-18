const { envPath } = require('./_env')

function mask(value, visible = 6) {
  if (!value) return null
  const trimmed = String(value).trim()
  if (trimmed.length <= visible) return trimmed
  return `${trimmed.slice(0, visible)}...(${trimmed.length})`
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY?.trim()

const enableDevRoutes = process.env.ENABLE_DEV_ROUTES?.trim()
const adminEmails = process.env.ADMIN_EMAILS?.trim()

console.log('ENV_FILE:', envPath)
console.log('NEXT_PUBLIC_SUPABASE_URL:', supabaseUrl || '(missing)')
console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY:', mask(supabaseAnonKey) || '(missing)')
console.log('SUPABASE_SERVICE_KEY:', mask(supabaseServiceKey) || '(missing)')
console.log('ENABLE_DEV_ROUTES:', enableDevRoutes || '(missing)')
console.log('ADMIN_EMAILS:', adminEmails || '(missing)')

if (!supabaseUrl) {
  console.error('缺少 NEXT_PUBLIC_SUPABASE_URL')
  process.exit(1)
}

if (!supabaseAnonKey) {
  console.error('缺少 NEXT_PUBLIC_SUPABASE_ANON_KEY')
  process.exit(1)
}

process.exit(0)
