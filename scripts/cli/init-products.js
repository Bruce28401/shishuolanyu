const { envPath } = require('./_env')

const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY?.trim()

function hasFlag(name) {
  return process.argv.includes(name) || process.argv.some((arg) => arg === `--${name}`)
}

async function run() {
  try {
    if (!supabaseUrl) {
      console.error('缺少 NEXT_PUBLIC_SUPABASE_URL')
      process.exit(1)
    }

    if (!supabaseServiceKey) {
      console.error('缺少 SUPABASE_SERVICE_KEY（初始化/写入需要 service key）')
      process.exit(1)
    }

    const confirm = process.argv.includes('--confirm')

    console.log('ENV_FILE:', envPath)
    console.log('Supabase URL:', supabaseUrl)
    console.log('Mode:', confirm ? 'write (confirm)' : 'check-only')

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    const { data: existingRow, error: checkError } = await supabase
      .from('products')
      .select('id', { count: 'exact', head: false })
      .limit(1)

    if (checkError) {
      if (checkError.code === 'PGRST205') {
        console.error('products 表不存在，需要先在 Supabase SQL Editor 创建表结构。')
        console.error('参考: supabase/database-setup.md 或相关 SQL 脚本')
        process.exit(1)
      }

      console.error('检查 products 表失败:', checkError.message)
      process.exit(1)
    }

    const hasAnyData = Array.isArray(existingRow) && existingRow.length > 0

    if (hasAnyData) {
      console.log('products 表已存在且已有数据，跳过初始化。')
      process.exit(0)
    }

    if (!confirm) {
      console.warn('products 表存在但为空。若要写入示例数据，请添加 --confirm。')
      process.exit(1)
    }

    const { data, error: insertError } = await supabase
      .from('products')
      .insert([
        {
          name: '蓝染帆布袋',
          description: '采用传统蓝染工艺制作的帆布袋，环保耐用，适合日常使用',
          price: 89.0,
          category: 'accessories',
          image_url: '/images/styles/indigo-dyed-canvas-bag.jpg',
          in_stock: true,
        },
        {
          name: '蓝染亚麻茶席',
          description: '天然亚麻材质，蓝染工艺制作，适合茶道爱好者使用',
          price: 128.0,
          category: 'home',
          image_url: '/images/styles/indigo-dyed-linen-tea-mat.jpg',
          in_stock: true,
        },
        {
          name: '现代蓝染艺术画',
          description: '融合传统与现代的蓝染艺术作品，适合家居装饰',
          price: 299.0,
          category: 'art',
          image_url: '/images/styles/modern-indigo-dyeing-art.jpg',
          in_stock: true,
        },
        {
          name: '扎染体验套装',
          description: '包含扎染所需全部材料和工具，适合初学者体验',
          price: 158.0,
          category: 'materials',
          image_url: '/images/styles/tie-dye-tutorial-hands-on.jpg',
          in_stock: true,
        },
        {
          name: '蜡染工艺布料',
          description: '采用传统蜡染工艺制作的布料，可自行裁剪制作各种物品',
          price: 198.0,
          category: 'materials',
          image_url: '/images/styles/wax-resist-dyeing-fabric.jpg',
          in_stock: true,
        },
      ])
      .select('id')

    if (insertError) {
      console.error('写入示例数据失败:', insertError.message)
      process.exit(1)
    }

    console.log('✅ products 示例数据写入成功，条数:', data?.length ?? 0)
    process.exit(0)
  } catch (err) {
    console.error('运行失败:', err instanceof Error ? err.message : String(err))
    process.exit(1)
  }
}

run()
