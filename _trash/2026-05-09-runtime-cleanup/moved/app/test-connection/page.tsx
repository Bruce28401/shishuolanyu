'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/contexts/auth-context'

type UserInfo = {
  authenticated: boolean
  userId: string | null
  email: string | null
}

export default function TestConnectionPage() {
  const [connectionStatus, setConnectionStatus] = useState<'testing' | 'success' | 'error'>('testing')
  const [error, setError] = useState<string | null>(null)
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const { user, loading } = useAuth()

  useEffect(() => {
    testConnection()
  }, [])

  const testConnection = async () => {
    try {
      setConnectionStatus('testing')
      setError(null)

      // 测试 Supabase 连接
      const supabase = createClient()
      
      // 测试基本连接
      const { error: dbError } = await supabase
        .from('player_profile')
        .select('count')
        .limit(1)

      if (dbError) {
        throw new Error(`数据库连接失败: ${dbError.message}`)
      }

      // 测试用户认证
      const { data: { user: authUser }, error: authError } = await supabase.auth.getUser()
      
      if (authError) {
        console.warn('认证检查失败:', authError.message)
      }

      setUserInfo({
        authenticated: !!authUser,
        userId: authUser?.id || null,
        email: authUser?.email || null
      })

      setConnectionStatus('success')
    } catch (err: unknown) {
      console.error('连接测试失败:', err)
      const message = err instanceof Error ? err.message : '连接测试失败'
      setError(message)
      setConnectionStatus('error')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Supabase 连接测试</h1>
        
        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold mb-4">连接状态</h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-medium">数据库连接:</span>
              {connectionStatus === 'testing' && (
                <span className="text-yellow-600">测试中...</span>
              )}
              {connectionStatus === 'success' && (
                <span className="text-green-600">✅ 成功</span>
              )}
              {connectionStatus === 'error' && (
                <span className="text-red-600">❌ 失败</span>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded p-3">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold mb-4">用户认证状态</h2>
          
          <div className="space-y-2">
            <div>
              <span className="font-medium">认证加载中:</span>
              <span className={loading ? 'text-yellow-600' : 'text-green-600'}>
                {loading ? ' 是' : ' 否'}
              </span>
            </div>
            
            <div>
              <span className="font-medium">用户已登录:</span>
              <span className={user ? 'text-green-600' : 'text-red-600'}>
                {user ? ' 是' : ' 否'}
              </span>
            </div>

            {userInfo && (
              <div className="mt-4 p-3 bg-gray-50 rounded">
                <pre className="text-sm">{JSON.stringify(userInfo, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">环境变量检查</h2>
          
          <div className="space-y-2 text-sm">
            <div>
              <span className="font-medium">NEXT_PUBLIC_SUPABASE_URL:</span>
              <span className="ml-2 text-gray-600">
                {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ 已设置' : '❌ 未设置'}
              </span>
            </div>
            
            <div>
              <span className="font-medium">NEXT_PUBLIC_SUPABASE_ANON_KEY:</span>
              <span className="ml-2 text-gray-600">
                {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ 已设置' : '❌ 未设置'}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <button
            onClick={testConnection}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            重新测试
          </button>
          
          <a
            href="/game/shop"
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            返回游戏
          </a>
        </div>
      </div>
    </div>
  )
}