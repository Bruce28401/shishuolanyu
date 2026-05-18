const { envPath } = require('./_env')

const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY?.trim()

const REQUIRED_TABLES = [
  'player_profile',
  'cloths',
  'cloth_scores',
  'user_inventory',
  'user_shops',
  'shop_listings',
  'transactions',
  'shop_visits',
  'shop_favorites',
]

async function run() {
  try {
    if (!supabaseUrl) {
      console.error('缺少 NEXT_PUBLIC_SUPABASE_URL')
      process.exit(1)
    }

    if (!supabaseServiceKey) {
      console.error('缺少 SUPABASE_SERVICE_KEY（检查游戏表结构建议使用 service key）')
      process.exit(1)
    }

    console.log('ENV_FILE:', envPath)
    console.log('Supabase URL:', supabaseUrl)

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    const tableStatus = {}

    for (const table of REQUIRED_TABLES) {
      try {
        const { error } = await supabase
          .from(table)
          .select('id', { count: 'exact', head: true })
          .limit(1)

        tableStatus[table] = !error
      } catch {
        tableStatus[table] = false
      }
    }

    const missingTables = Object.entries(tableStatus)
      .filter(([, exists]) => !exists)
      .map(([table]) => table)

    console.log('Table status:', JSON.stringify(tableStatus, null, 2))

    if (missingTables.length) {
      console.error('❌ 缺少表:', missingTables.join(', '))
      console.error('请在 Supabase SQL Editor 执行: supabase/migrations/game_system_init.sql')
      process.exit(1)
    }

    console.log('✅ 游戏数据库表检查通过')
    process.exit(0)
  } catch (err) {
    console.error('运行失败:', err instanceof Error ? err.message : String(err))
    process.exit(1)
  }
}

run()
