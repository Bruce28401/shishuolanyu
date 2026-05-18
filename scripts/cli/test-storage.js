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

const supabase = createClient(supabaseUrl, key, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

const DEFAULT_BUCKETS = ['products-images', 'courses-images', 'avatars', 'courses-videos', 'products-videos']

function parseBucketsArg() {
  const arg = process.argv.find((item) => item.startsWith('--buckets='))
  if (!arg) return DEFAULT_BUCKETS
  const value = arg.split('=').slice(1).join('=').trim()
  if (!value) return DEFAULT_BUCKETS
  return value
    .split(',')
    .map((b) => b.trim())
    .filter(Boolean)
}

async function run() {
  try {
    console.log('开始测试 Supabase Storage...')

    console.log('ENV_FILE:', envPath)
    console.log('Auth key type:', keyType)
    if (keyType === 'anon') {
      console.warn('⚠️ 当前使用 anon key。某些项目下 anon 可能无法 listBuckets，出现 bucket 数量为 0 并不代表实际没有 bucket。')
    }

    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets()
    if (bucketsError) {
      console.error('❌ 无法列出 buckets:', bucketsError.message)
      process.exit(1)
    }

    console.log('✅ listBuckets 成功，bucket 数量:', buckets?.length ?? 0)

    const bucketsToTest = parseBucketsArg()
    console.log('将检查 buckets:', bucketsToTest.join(', '))

    const existingBucketNames = new Set((buckets || []).map((b) => b.name))

    let hasFailure = false

    for (const bucketName of bucketsToTest) {
      if (!existingBucketNames.has(bucketName)) {
        console.warn(`⚠️ bucket 不存在: ${bucketName}`)
        hasFailure = true
        continue
      }

      const { data: files, error: listError } = await supabase.storage.from(bucketName).list()
      if (listError) {
        console.error(`❌ bucket ${bucketName} list 失败:`, listError.message)
        hasFailure = true
        continue
      }

      console.log(`✅ bucket ${bucketName} 可访问，文件数: ${files?.length ?? 0}`)
    }

    if (hasFailure) {
      process.exit(1)
    }

    console.log('Storage 检查通过')
    process.exit(0)
  } catch (err) {
    console.error('运行失败:', err instanceof Error ? err.message : String(err))
    process.exit(1)
  }
}

run()
