import { NextResponse } from 'next/server'

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      status: 'deprecated',
      message: '该接口已下线（避免写入测试数据）。请使用前端页面流程或后续 CLI 工具进行验证。',
      recommended: ['npm run cli:test-supabase'],
    },
    { status: 410 }
  )
}
