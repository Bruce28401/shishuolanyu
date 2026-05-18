#!/usr/bin/env node

const path = require('path')
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: path.resolve(process.cwd(), '.env.local') })

const featuredProducts = require('../data/homepage-featured-products.json')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_KEY

if (!supabaseUrl || !serviceKey) {
  console.error('Missing Supabase credentials in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceKey)

async function main() {
  console.log(`Importing ${featuredProducts.length} homepage featured products...`)

  for (const product of featuredProducts) {
    const productRecord = {
      id: product.id,
      slug: product.slug,
      name: product.name,
      description: product.description,
      price: product.price,
      original_price: product.originalPrice,
      category: product.category,
      inventory: product.inventory,
      status: 'published',
      is_new: product.isNew,
      discount: product.discount,
      metadata: {
        homepageFeatured: true,
        homepageTag: product.tag,
      },
    }

    const { error: upsertError } = await supabase
      .from('products')
      .upsert(productRecord, { onConflict: 'id' })

    if (upsertError) {
      throw new Error(`Failed to upsert product ${product.name}: ${upsertError.message}`)
    }

    const { error: deleteMediaError } = await supabase
      .from('product_media')
      .delete()
      .eq('product_id', product.id)

    if (deleteMediaError) {
      throw new Error(`Failed to clear media for ${product.name}: ${deleteMediaError.message}`)
    }

    const mediaRecords = product.media.map((url, index) => ({
      product_id: product.id,
      type: 'image',
      url,
      position: index,
      cover: index === 0,
      metadata: {
        source: 'local-storage',
        homepageFeatured: true,
      },
    }))

    const { error: mediaInsertError } = await supabase
      .from('product_media')
      .insert(mediaRecords)

    if (mediaInsertError) {
      throw new Error(`Failed to insert media for ${product.name}: ${mediaInsertError.message}`)
    }

    console.log(`Imported: ${product.name}`)
  }

  console.log('Homepage featured products import complete.')
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
