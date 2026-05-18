#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: path.resolve(process.cwd(), '.env.local') })

const featuredProducts = require('../data/homepage-featured-products.json')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_KEY
const bucketName = process.env.SUPABASE_PRODUCT_BUCKET || 'product-media'
const localBaseDir = path.resolve(process.cwd(), 'local-storage')

if (!supabaseUrl || !serviceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_KEY in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceKey)

function normalizeLocalPath(mediaPath) {
  if (!mediaPath.startsWith('/api/files/local/')) {
    throw new Error(`Unsupported media path: ${mediaPath}`)
  }

  return path.join(localBaseDir, mediaPath.replace('/api/files/local/', ''))
}

async function uploadFile(localFilePath, remotePath) {
  const fileBuffer = await fs.promises.readFile(localFilePath)
  const fileExt = path.extname(localFilePath).toLowerCase()
  const contentType =
    fileExt === '.png'
      ? 'image/png'
      : fileExt === '.webp'
        ? 'image/webp'
        : fileExt === '.jpg' || fileExt === '.jpeg'
          ? 'image/jpeg'
          : 'application/octet-stream'

  const { error: uploadError } = await supabase.storage
    .from(bucketName)
    .upload(remotePath, fileBuffer, { contentType, upsert: true })

  if (uploadError) {
    throw uploadError
  }

  const { data } = supabase.storage.from(bucketName).getPublicUrl(remotePath)
  return data.publicUrl
}

async function main() {
  console.log(`Uploading homepage featured media to bucket "${bucketName}"...`)

  for (const product of featuredProducts) {
    console.log(`\nProcessing: ${product.name}`)

    const mediaRecords = []

    for (let index = 0; index < product.media.length; index += 1) {
      const mediaPath = product.media[index]
      const localFilePath = normalizeLocalPath(mediaPath)

      if (!fs.existsSync(localFilePath)) {
        throw new Error(`Local file does not exist: ${localFilePath}`)
      }

      const fileName = path.basename(localFilePath)
      const remotePath = `homepage-featured/${product.slug}/${fileName}`
      const publicUrl = await uploadFile(localFilePath, remotePath)

      mediaRecords.push({
        product_id: product.id,
        type: 'image',
        url: publicUrl,
        position: index,
        cover: index === 0,
        metadata: {
          source: 'supabase-storage',
          remotePath,
          homepageFeatured: true,
        },
      })

      console.log(`  Uploaded ${fileName}`)
    }

    const { error: deleteError } = await supabase
      .from('product_media')
      .delete()
      .eq('product_id', product.id)

    if (deleteError) {
      throw deleteError
    }

    const { error: insertError } = await supabase
      .from('product_media')
      .insert(mediaRecords)

    if (insertError) {
      throw insertError
    }

    console.log(`  Updated product_media for ${product.slug}`)
  }

  console.log('\nDone.')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
