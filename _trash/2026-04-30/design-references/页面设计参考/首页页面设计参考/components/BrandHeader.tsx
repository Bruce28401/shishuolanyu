
import React from 'react';
import { Search, Bell } from 'lucide-react';

const BrandHeader: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#F9F7F2]/90 backdrop-blur-md border-b border-indigo-100 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {/* Brand Logo - Stylized Indigo Drop */}
        <div className="w-10 h-10 indigo-gradient rounded-xl flex items-center justify-center shadow-lg shadow-indigo-900/20 text-white relative overflow-hidden shrink-0">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
             <svg width="40" height="40" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="15" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2 2" />
             </svg>
          </div>
          <span className="font-serif-zh text-lg font-bold">蓝</span>
        </div>
        
        {/* Brand Name - Noto Serif for Heritage feel */}
        <div className="hidden sm:block">
          <h1 className="font-serif-zh text-xl font-black text-indigo-900 leading-none">世说蓝语</h1>
          <p className="text-[9px] uppercase tracking-widest text-indigo-400 font-bold mt-0.5">Indigo Story</p>
        </div>
      </div>

      <div className="flex-1 mx-3">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400 group-focus-within:text-indigo-600 transition-colors" />
          <input 
            type="text" 
            placeholder="寻觅染艺 · 匠人 · 好物" 
            className="w-full h-10 bg-white border border-indigo-100 rounded-full pl-10 pr-4 text-sm focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder:text-indigo-200"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="w-10 h-10 rounded-full border border-indigo-50 flex items-center justify-center text-indigo-400 hover:bg-white transition-all relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-[#B71C1C] rounded-full border-2 border-[#F9F7F2]"></span>
        </button>
        <button className="w-10 h-10 rounded-full border-2 border-white shadow-sm overflow-hidden shrink-0">
          <img src="https://picsum.photos/seed/indigo-user/100/100" alt="Avatar" className="w-full h-full object-cover" />
        </button>
      </div>
    </header>
  );
};

export default BrandHeader;
