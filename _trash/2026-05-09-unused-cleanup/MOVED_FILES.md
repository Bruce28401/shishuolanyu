# 2026-05-09 Unused Cleanup

本次仅移动“已核对为当前代码无引用”的旧版本文件与已被 `.jpg` 替代的重复 `.png` 资源。

## 旧版本代码

- `app/teaching/[id]/page-new.tsx`
- `app/teaching/[id]/page-fixed.tsx`
- `app/teaching/[id]/page-simple.tsx`
- `app/teaching/[id]/page-with-api.tsx`
- `app/teaching/[id]/page-enhanced.tsx`
- `app/teaching/[id]/page-enhanced-beautiful.tsx`
- `app/teaching/[id]/page-bilibili-style.tsx`
- `app/api/user/favorites/route-old.ts`
- `app/game/shop/page-old.tsx`
- `components/game/workshop/IndigoWorkshop.old.tsx`
- `components/game/canvas/IndigoCanvas.old.tsx`
- `components/game/canvas/DyeCanvas.old.tsx`
- `components/game/shop/ShopScene-old.tsx`
- `components/game/background/DayRiverBackground.v3.tsx`
- `components/game/background/DayRiverBackground.v4.tsx`

## 重复 PNG 资源

### Welcome

- `public/welcome/slide-01.png`
- `public/welcome/slide-02.png`
- `public/welcome/slide-03.png`
- `public/welcome/slide-04.png`

### Course Covers

- `public/course-covers/01.png`
- `public/course-covers/02.png`
- `public/course-covers/03.png`
- `public/course-covers/04.png`
- `public/course-covers/05.png`
- `public/course-covers/06.png`
- `public/course-covers/07.png`
- `public/course-covers/08.png`
- `public/course-covers/09.png`
- `public/course-covers/10.png`
- `public/course-covers/11.png`

### Article Banners

- `public/article-banners/indigo-app-vision.png`
- `public/article-banners/indigo-dyeing-process.png`
- `public/article-banners/indigo-lifestyle-products.png`
- `public/article-banners/indigo-pattern-fabric.png`

### Culture Covers

- `public/culture-covers/indigo-digital-heritage.png`
- `public/culture-covers/indigo-handcraft-process.png`
- `public/culture-covers/indigo-lifestyle-revival.png`
- `public/culture-covers/indigo-pattern-language.png`

### Home Backgrounds

- `public/home-backgrounds/home-page-full-01.png`
- `public/home-backgrounds/homepage-bg-01.png`
- `public/home-backgrounds/homepage-bg-20260505.png`
- `public/home-backgrounds/indigo-home-bg-20260505.png`

## 生成产物与日志

这批文件属于本地运行、测试或编译后生成的产物，不是正式源码，移入垃圾桶后可按需重新生成。

- `playwright-report/`
- `test-results/`
- `.next-dev.err.log`
- `.next-dev.out.log`
- `tsconfig.tsbuildinfo`
