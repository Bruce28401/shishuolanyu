import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json(
    {
      success: false,
      status: 'deprecated',
      message: '该接口已迁移到 CLI，请使用 npm scripts 运行。',
      recommended: [
        'npm run cli:test-supabase-detailed',
        'npm run cli:test-supabase-detailed -- --env=.env.local',
      ],
    },
    { status: 410 }
  )
}