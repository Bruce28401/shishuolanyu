
import React, { useState } from 'react';
import BrandHeader from './components/BrandHeader';
import HeroBanner from './components/HeroBanner';
import CategoryNav from './components/CategoryNav';
import PatternGenerator from './components/PatternGenerator';
import { TUTORIALS, PRODUCTS } from './constants';
import { Home, Compass, ShoppingBag, User, Plus, ArrowRight, GraduationCap, Clock } from 'lucide-react';
import { AppTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  return (
    <div className="min-h-screen pb-32">
      <BrandHeader />
      
      <main className="max-w-2xl mx-auto">
        <HeroBanner />
        <CategoryNav onAiClick={() => setIsAiModalOpen(true)} />

        {/* Section Divider with Pattern */}
        <div className="flex items-center justify-center opacity-30 my-8 px-12">
          <div className="h-px bg-indigo-300 w-full"></div>
          <div className="w-8 h-8 mx-2 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-indigo-900">
               <path fill="currentColor" d="M12 2L9 9l-7 3 7 3 3 7 3-7 7-3-7-3-3-7z" />
            </svg>
          </div>
          <div className="h-px bg-indigo-300 w-full"></div>
        </div>

        {/* Tutorials Section */}
        <section className="px-4 mb-10">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="font-serif-zh font-bold text-xl text-indigo-900 flex items-center gap-2">
                <span className="w-1 h-6 bg-[#B71C1C] rounded-full"></span>
                精选教程
              </h3>
              <p className="text-[10px] text-indigo-400 mt-1 ml-3 tracking-widest uppercase">Traditional Craft Course</p>
            </div>
            <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 px-3 py-1.5 rounded-full transition-all">
              查看全部 <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="flex overflow-x-auto gap-4 no-scrollbar pb-4 snap-x">
            {TUTORIALS.map((t) => (
              <div key={t.id} className="min-w-[280px] bg-white rounded-3xl overflow-hidden shadow-sm border border-indigo-50 snap-center group hover:shadow-md transition-all">
                <div className="relative aspect-video overflow-hidden">
                  <img src={t.imageUrl} alt={t.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-lg text-indigo-900 text-[10px] font-bold shadow-sm">
                    {t.level}必修
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 text-white text-[10px] font-medium">
                    <Clock className="w-3 h-3" /> {t.duration}
                  </div>
                </div>
                <div className="p-4 flex justify-between items-start">
                  <div>
                    <h4 className="font-serif-zh font-bold text-indigo-900 text-lg mb-2">{t.title}</h4>
                    <div className="flex items-center gap-3 text-[11px] text-indigo-400">
                      <span className="flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5" /> {t.students} 人在学</span>
                    </div>
                  </div>
                  <span className={`text-xs font-bold ${t.price === 'free' ? 'text-[#B71C1C]' : 'text-indigo-600'}`}>
                    {t.price === 'free' ? '免费试看' : `¥${t.price}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Marketplace Section */}
        <section className="px-4 mb-10">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="font-serif-zh font-bold text-xl text-indigo-900 flex items-center gap-2">
                <span className="w-1 h-6 bg-[#B71C1C] rounded-full"></span>
                匠心优品
              </h3>
              <p className="text-[10px] text-indigo-400 mt-1 ml-3 tracking-widest uppercase">Masterpiece Market</p>
            </div>
            <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 px-3 py-1.5 rounded-full transition-all">
              进店逛逛 <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {PRODUCTS.map((p) => (
              <div key={p.id} className="bg-white rounded-3xl p-2.5 shadow-sm border border-transparent hover:border-indigo-100 hover:shadow-lg transition-all group">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 bg-indigo-50">
                  <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {p.tag && (
                    <div className={`absolute top-0 left-0 px-2 py-1 text-[9px] font-bold text-white rounded-br-xl shadow-md ${p.tag.includes('热销') ? 'bg-[#B71C1C]' : 'indigo-gradient'}`}>
                      {p.tag}
                    </div>
                  )}
                </div>
                <div className="px-1">
                  <h4 className="text-xs font-bold text-indigo-900 line-clamp-2 leading-tight mb-2 min-h-[2.5em]">{p.name}</h4>
                  <div className="flex justify-between items-end">
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-[10px] font-bold text-[#B71C1C]">¥</span>
                      <span className="text-lg font-serif-zh font-bold text-[#B71C1C] leading-none">{p.price}</span>
                    </div>
                    <span className="text-[9px] text-indigo-400 bg-indigo-50 px-1.5 py-0.5 rounded">{p.sales}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#F9F7F2]/90 backdrop-blur-xl border-t border-indigo-100 px-6 pt-3 pb-8 z-50 rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(26,35,126,0.1)]">
        <div className="max-w-md mx-auto flex justify-between items-center relative h-12">
          <button 
            onClick={() => setActiveTab(AppTab.HOME)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === AppTab.HOME ? 'text-indigo-900' : 'text-indigo-300'}`}
          >
            <Home className={`w-6 h-6 ${activeTab === AppTab.HOME ? 'fill-current' : ''}`} />
            <span className="text-[10px] font-bold">首页</span>
          </button>
          
          <button 
            onClick={() => setActiveTab(AppTab.EXPLORE)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === AppTab.EXPLORE ? 'text-indigo-900' : 'text-indigo-300'}`}
          >
            <Compass className="w-6 h-6" />
            <span className="text-[10px] font-bold">探索</span>
          </button>

          {/* Fab Button */}
          <div className="relative -top-10">
            <div className="absolute inset-0 bg-[#B71C1C] rounded-full blur-xl opacity-20 scale-150"></div>
            <button 
              className="relative w-14 h-14 rounded-full bg-[#B71C1C] text-white flex items-center justify-center shadow-2xl border-4 border-[#F9F7F2] hover:scale-105 active:scale-95 transition-all"
              onClick={() => setIsAiModalOpen(true)}
            >
              <Plus className="w-8 h-8" />
            </button>
          </div>

          <button 
            onClick={() => setActiveTab(AppTab.MARKET)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === AppTab.MARKET ? 'text-indigo-900' : 'text-indigo-300'}`}
          >
            <ShoppingBag className="w-6 h-6" />
            <span className="text-[10px] font-bold">市集</span>
          </button>

          <button 
            onClick={() => setActiveTab(AppTab.PROFILE)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === AppTab.PROFILE ? 'text-indigo-900' : 'text-indigo-300'}`}
          >
            <User className="w-6 h-6" />
            <span className="text-[10px] font-bold">我的</span>
          </button>
        </div>
      </nav>

      {/* AI Modal */}
      <PatternGenerator isOpen={isAiModalOpen} onClose={() => setIsAiModalOpen(false)} />
    </div>
  );
};

export default App;
