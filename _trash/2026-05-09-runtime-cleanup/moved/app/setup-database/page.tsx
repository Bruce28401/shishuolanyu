'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { CheckCircle, ExternalLink, Copy } from 'lucide-react'

export default function DatabaseSetupPage() {
  const [copied, setCopied] = useState(false)

  const openSupabaseConsole = () => {
    window.open('https://supabase.com/dashboard', '_blank')
  }

  const copyCommand = () => {
    const cmd = 'npm run cli:init-products -- --confirm'
    navigator.clipboard.writeText(cmd)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="container mx-auto py-10 px-4 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>数据库初始化</CardTitle>
          <CardDescription>
            初始化/写入示例数据已迁移到 CLI（更安全、更可控）。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant={"default"}>
            <CheckCircle className="h-4 w-4" />
            <AlertTitle>推荐方式：使用 CLI 初始化</AlertTitle>
            <AlertDescription>
              请在项目根目录运行：
              <br />
              <code>npm run cli:init-products -- --confirm</code>
            </AlertDescription>
          </Alert>

          <div className="flex flex-col space-y-2">
            <Button 
              onClick={copyCommand}
              className="w-full"
            >
              <Copy className="mr-2 h-4 w-4" />
              {copied ? '已复制命令' : '复制 CLI 命令'}
            </Button>
            
            <p className="text-sm text-gray-500 text-center">
              注：CLI 默认只检查；加 --confirm 才会写入示例数据
            </p>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-sm font-medium mb-2">手动初始化（创建表结构）</h3>
            <p className="text-sm text-gray-600 mb-3">
              如果提示 products 表不存在，请在 Supabase SQL Editor 执行项目里的 SQL/说明文档。
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={openSupabaseConsole}
              className="flex items-center"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              打开Supabase控制台
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}