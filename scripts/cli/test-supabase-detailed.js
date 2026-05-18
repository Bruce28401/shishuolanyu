const { envPath } = require('./_env')

const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY?.trim()
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()

if (!supabaseUrl) {
  console.error('缺少 NEXT_PUBLIC_SUPABASE_URL')
  process.exit(1)
}

const key = supabaseServiceKey || supabaseAnonKey
if (!key) {
  console.error('缺少 SUPABASE_SERVICE_KEY 或 NEXT_PUBLIC_SUPABASE_ANON_KEY')
  process.exit(1)
}

console.log('ENV_FILE:', envPath)

const supabase = createClient(supabaseUrl, key, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

async function run() {
  try {
    const { data, error } = await supabase.from('products').select('count').limit(1)

    if (error) {
      console.error('Supabase错误:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      })
      process.exit(1)
    }

    console.log('Supabase连接成功，products查询返回:', data)
    process.exit(0)
  } catch (err) {
    console.error('运行失败:', err instanceof Error ? err.message : String(err))
    process.exit(1)
  }
}

run()
