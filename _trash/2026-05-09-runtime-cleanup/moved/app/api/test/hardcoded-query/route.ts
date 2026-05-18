import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json(
    {
      success: false,
      status: 'deprecated',
      message: '该接口已下线。硬编码密钥的实现已移除，请使用 CLI/本地脚本进行测试。',
      recommended: ['npm run cli:check-env', 'npm run cli:test-supabase'],
    },
    { status: 410 }
  )
}