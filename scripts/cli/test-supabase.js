const { envPath } = require('./_env')

const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY?.trim()

if (!supabaseUrl) {
  console.error('缺少 NEXT_PUBLIC_SUPABASE_URL')
  process.exit(1)
}

const key = supabaseServiceKey || supabaseAnonKey
const keyType = supabaseServiceKey ? 'service' : 'anon'

if (!key) {
  console.error('缺少 SUPABASE_SERVICE_KEY 或 NEXT_PUBLIC_SUPABASE_ANON_KEY')
  process.exit(1)
}

console.log('ENV_FILE:', envPath)
console.log('Supabase URL:', supabaseUrl)
console.log('Auth key type:', keyType)

const supabase = createClient(supabaseUrl, key, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

const REQUIRED_TABLES = ['profiles', 'products', 'cart_items', 'orders', 'courses']

async function run() {
  try {
    const { error: baseError } = await supabase
      .from('profiles')
      .select('id', { count: 'exact', head: true })
      .limit(1)

    if (baseError) {
      console.error('数据库连接失败:', baseError.message)
      process.exit(1)
    }

    const status = {}
    const missing = []

    for (const table of REQUIRED_TABLES) {
      const { error } = await supabase
        .from(table)
        .select('id', { count: 'exact', head: true })
        .limit(1)

      status[table] = error ? { exists: false, error: error.message } : { exists: true, error: null }
      if (error) missing.push(table)
    }

    console.log('Table status:', JSON.stringify(status, null, 2))

    if (missing.length) {
      console.error(`缺少或不可访问的表: ${missing.join(', ')}`)
      process.exit(1)
    }

    console.log('Supabase连接与表检查通过')
    process.exit(0)
  } catch (err) {
    console.error('运行失败:', err instanceof Error ? err.message : String(err))
    process.exit(1)
  }
}

run()
