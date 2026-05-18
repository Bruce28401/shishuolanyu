/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs")
const path = require("path")
const dotenv = require("dotenv")
const { createClient } = require("@supabase/supabase-js")

dotenv.config({ path: path.join(process.cwd(), ".env.local") })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_KEY

if (!supabaseUrl || !serviceKey) {
  console.error("缺少 Supabase 环境变量，请检查 .env.local 中的 URL 和 SUPABASE_SERVICE_KEY。")
  process.exit(1)
}

const dataPath = path.join(process.cwd(), "data", "culture-articles-curated.json")
const articles = JSON.parse(fs.readFileSync(dataPath, "utf8"))
const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})

async function main() {
  console.log(`准备同步 ${articles.length} 篇精选文化文章...`)
  console.log("本次同步仅更新当前精选文章，不再执行整表清空。")

  const { error: upsertError } = await supabase.from("culture_articles").upsert(articles, {
    onConflict: "id",
  })

  if (upsertError) {
    throw upsertError
  }

  const { data: current, error: verifyError } = await supabase
    .from("culture_articles")
    .select("id, slug, title, category, featured")
    .order("created_at", { ascending: false })

  if (verifyError) {
    throw verifyError
  }

  console.log("同步完成，当前文章列表：")
  current.forEach((item) => {
    console.log(`- ${item.title} [${item.category}] ${item.featured ? "精选" : ""}`)
  })
}

main().catch((error) => {
  console.error("同步精选文化文章失败：", error.message || error)
  process.exit(1)
})
