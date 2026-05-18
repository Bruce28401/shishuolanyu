"use client"

import { ThemeDemo } from "@/components/theme-demo"
import { BottomNav } from "@/components/navigation/bottom-nav"

export default function ThemeTestPage() {
  return (
    <div className="page-container">
      {/* 顶部导航栏 */}
      <header className="nav-header px-4 py-4">
        <div className="flex items-center justify-center">
          <h1 className="text-xl font-bold heading-primary">渐变蓝韵主题测试</h1>
        </div>
      </header>

      {/* 主题演示内容 */}
      <div className="flex-1">
        <ThemeDemo />
      </div>

      {/* 底部导航 */}
      <BottomNav />
    </div>
  )
}