"use client"

import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sun, Palette, Sparkles, Waves, Star } from "lucide-react"

export function ThemeDemo() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="p-6 space-y-8">
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-bold heading-primary">主题演示</h2>
        <p className="text-muted-foreground">当前主题: <span className="font-semibold text-accent">{theme}</span></p>
        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto"></div>
      </div>

      {/* 主题切换按钮 */}
      <div className="flex gap-4 justify-center flex-wrap">
        <Button
          variant={theme === 'light' ? 'default' : 'outline'}
          onClick={() => setTheme('light')}
          className="flex items-center gap-2 min-w-[120px]"
        >
          <Sun className="h-4 w-4" />
          浅色模式
        </Button>
        <Button
          variant={theme === 'porcelain-blue' ? 'default' : 'outline'}
          onClick={() => setTheme('porcelain-blue')}
          className="flex items-center gap-2 min-w-[120px]"
        >
          <Waves className="h-4 w-4" />
          蓝染水墨
        </Button>
        <Button
          variant={theme === 'indigo-gradient' ? 'default' : 'outline'}
          onClick={() => setTheme('indigo-gradient')}
          className="flex items-center gap-2 min-w-[120px] btn-indigo"
        >
          <Palette className="h-4 w-4" />
          渐变蓝韵
        </Button>
      </div>

      {/* 毛玻璃效果演示 */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold heading-secondary flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          毛玻璃效果展示
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6 glassmorphism-subtle">
            <h4 className="font-semibold text-foreground mb-2">轻微毛玻璃</h4>
            <p className="text-muted-foreground text-sm">适用于背景元素和装饰性内容。</p>
          </Card>

          <Card className="p-6 glassmorphism">
            <h4 className="font-semibold text-foreground mb-2">标准毛玻璃</h4>
            <p className="text-muted-foreground text-sm">适用于主要内容卡片和面板。</p>
          </Card>

          <Card className="p-6 glassmorphism-strong">
            <h4 className="font-semibold text-foreground mb-2">强毛玻璃</h4>
            <p className="text-muted-foreground text-sm">适用于重要弹窗和模态框。</p>
          </Card>
        </div>
      </div>

      {/* 文化卡片演示 */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold heading-secondary flex items-center gap-2">
          <Waves className="h-5 w-5 text-accent" />
          蓝染文化卡片
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-6 cultural-card">
            <h4 className="font-semibold text-foreground mb-2">传统蓝染工艺</h4>
            <p className="text-muted-foreground text-sm mb-4">
              蓝染是中国传统的染色工艺，以靛蓝为主要染料，通过多次浸染形成深浅不一的蓝色层次。
            </p>
            <div className="flex gap-2">
              <span className="category-tag">传统工艺</span>
              <span className="price-tag">¥299</span>
            </div>
          </Card>

          <Card className="p-6 cultural-card shimmer-effect">
            <h4 className="font-semibold text-foreground mb-2">现代蓝染创新</h4>
            <p className="text-muted-foreground text-sm mb-4">
              结合现代设计理念，将传统蓝染工艺应用于当代生活用品，传承与创新并重。
            </p>
            <div className="flex gap-2">
              <span className="category-tag">现代设计</span>
              <span className="price-tag">¥599</span>
            </div>
          </Card>
        </div>
      </div>

      {/* 按钮样式演示 */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold heading-secondary flex items-center gap-2">
          <Star className="h-5 w-5 text-accent" />
          按钮样式展示
        </h3>
        <div className="flex gap-4 flex-wrap">
          <Button className="btn-indigo">蓝染按钮</Button>
          <Button className="btn-gold">金色按钮</Button>
          <Button variant="outline" className="border-border">轮廓按钮</Button>
          <Button variant="secondary">次要按钮</Button>
          <Button variant="ghost">幽灵按钮</Button>
        </div>
      </div>

      {/* 输入框演示 */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold heading-secondary">输入框样式</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            type="text" 
            placeholder="标准输入框" 
            className="input-indigo"
          />
          <input 
            type="text" 
            placeholder="搜索蓝染作品..." 
            className="search-input rounded-lg"
          />
        </div>
      </div>

      {/* 标签演示 */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold heading-secondary">标签样式展示</h3>
        <div className="flex gap-3 flex-wrap">
          <span className="price-tag">¥299</span>
          <span className="price-tag">¥599</span>
          <span className="category-tag">传统工艺</span>
          <span className="category-tag">现代设计</span>
          <span className="category-tag">限量版</span>
          <span className="droplet-tag">新品</span>
          <span className="droplet-tag">热销</span>
        </div>
      </div>

      {/* 分割线演示 */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold heading-secondary">分割线效果</h3>
        <div className="divider-indigo"></div>
        <div className="divider-wave"></div>
        <div className="divider-pattern"></div>
      </div>

      {/* 特殊效果演示 */}
      {theme === 'indigo-gradient' && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold heading-secondary">渐变蓝韵特效</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6 glow-effect glassmorphism">
              <h4 className="font-semibold text-foreground mb-2">发光效果</h4>
              <p className="text-muted-foreground text-sm">
                柔和的蓝色光晕，营造神秘的蓝染氛围。
              </p>
            </Card>

            <Card className="p-6 shimmer-effect glassmorphism">
              <h4 className="font-semibold text-foreground mb-2">闪烁效果</h4>
              <p className="text-muted-foreground text-sm">
                微妙的光线扫过，如同染料在布料中流动。
              </p>
            </Card>
          </div>
        </div>
      )}

      {/* 主题说明 */}
      <div className="glassmorphism-subtle rounded-xl p-6 space-y-3">
        <h3 className="text-lg font-semibold text-foreground">渐变蓝韵主题特色</h3>
        <ul className="space-y-2 text-muted-foreground text-sm">
          <li>• 动态渐变背景，25秒循环流动动画</li>
          <li>• 多层次毛玻璃效果，营造现代感</li>
          <li>• OKLCH色彩空间，更自然的色彩过渡</li>
          <li>• 传统蓝染色调与现代设计的完美融合</li>
          <li>• 金色强调色，体现匠心品质</li>
          <li>• 响应式设计，移动端性能优化</li>
        </ul>
      </div>
    </div>
  )
}