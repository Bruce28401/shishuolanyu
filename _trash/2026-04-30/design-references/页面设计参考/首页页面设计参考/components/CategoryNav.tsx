
import React from 'react';
import { CATEGORIES } from '../constants';

interface CategoryNavProps {
  onAiClick: () => void;
}

const CategoryNav: React.FC<CategoryNavProps> = ({ onAiClick }) => {
  return (
    <section className="px-4 py-2">
      <div className="grid grid-cols-4 gap-4">
        {CATEGORIES.map((cat, idx) => (
          <button 
            key={idx}
            onClick={cat.name === 'AI创作' ? onAiClick : undefined}
            className="flex flex-col items-center gap-2 group transition-transform active:scale-95"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm border border-indigo-50 ${cat.color} group-hover:shadow-md transition-all`}>
              {cat.icon}
            </div>
            <span className="text-[11px] font-bold text-indigo-900/80 group-hover:text-indigo-600 tracking-wide">{cat.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default CategoryNav;
