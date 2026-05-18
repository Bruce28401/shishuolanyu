
import React from 'react';

const HeroBanner: React.FC = () => {
  return (
    <section className="px-4 py-4">
      <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer border border-white/20">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3iCBsg9v_jLlXTaYNJDX9ey7hQx0WVMoR5X1rbziZQFyqZbngJ5_x3lKIeLe9qR2PUpmEfPWBYu3gM0UEcM5jDP4GqTHx9fp-ALGEMRPoU_vkDZQJP7uywKU4a_XjbmD8Y3hCg0ahUi-AyJpSKx9FclhUj5SmrCc_gtvy9wmZw8CBmuTcK0T6qYxUS3srUjKT2gHP7Zzfb5lcpnQFyMVKrqWV6Hzys7vYD-mderncnI7JbPyNhBHMsySo-qyh0Zh_X7upNSIuxKr7" 
          alt="Indigo Art" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 via-indigo-900/20 to-transparent"></div>
        
        {/* Floating Tag */}
        <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-white text-[10px] font-bold tracking-widest uppercase">
          Daily Curator
        </div>

        <div className="absolute bottom-0 left-0 p-6 text-white max-w-sm">
          <span className="inline-block px-2 py-0.5 bg-[#B71C1C] text-[10px] font-bold rounded mb-2 shadow-lg">本周精选</span>
          <h2 className="text-2xl font-serif-zh font-bold mb-2 leading-tight">探寻千年蓝染非遗之美</h2>
          <p className="text-xs text-indigo-100 font-light opacity-90 line-clamp-2">走进贵州深山，跨越时空的对话：看草木如何为布匹赋予灵魂。</p>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-6 right-6 flex items-center gap-1.5">
          <div className="w-6 h-1 bg-[#B71C1C] rounded-full"></div>
          <div className="w-1.5 h-1 bg-white/40 rounded-full"></div>
          <div className="w-1.5 h-1 bg-white/40 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
