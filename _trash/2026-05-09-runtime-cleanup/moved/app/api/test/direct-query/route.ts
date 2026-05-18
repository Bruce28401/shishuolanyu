import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json(
    {
      success: false,
      status: 'deprecated',
      message: '该接口已迁移到 CLI，请使用 scripts/dev-tools 或 scripts/cli 执行。',
      recommended: [
        'npm run cli:check-env',
        'npm run cli:test-supabase',
        'node scripts/dev-tools/test-direct-query.js',
      ],
    },
    { status: 410 }
  )
}