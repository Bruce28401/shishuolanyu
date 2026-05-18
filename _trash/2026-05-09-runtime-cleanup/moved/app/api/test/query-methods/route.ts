import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json(
    {
      success: false,
      status: 'deprecated',
      message: '该接口已迁移到本地脚本（后续会继续收敛为 scripts/cli）。',
      recommended: ['node scripts/dev-tools/test-different-queries.js', 'node scripts/dev-tools/test-direct-query.js'],
    },
    { status: 410 }
  )
}