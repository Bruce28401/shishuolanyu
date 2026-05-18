
import React, { useState } from 'react';
import { Sparkles, X, Wand2, RefreshCcw } from 'lucide-react';
import { generatePatternDescription } from '../services/geminiService';

interface PatternGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
}

const PatternGenerator: React.FC<PatternGeneratorProps> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    const data = await generatePatternDescription(prompt);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-indigo-950/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-md bg-[#F9F7F2] rounded-3xl overflow-hidden shadow-2xl border border-indigo-100 flex flex-col max-h-[90vh]">
        <div className="indigo-gradient p-6 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6" />
            <h3 className="font-serif-zh text-xl font-bold">AI 染艺灵感</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {!result ? (
            <div className="space-y-4">
              <p className="text-sm text-indigo-900/70 leading-relaxed">
                输入您的创作灵感（如：深海的漩涡、晨雾中的松柏），AI 将为您构思专属蓝染纹样方案。
              </p>
              <div className="relative">
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="请输入您的灵感描述..."
                  className="w-full h-32 bg-white border border-indigo-100 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-indigo-200 resize-none"
                />
              </div>
              <button 
                onClick={handleGenerate}
                disabled={loading || !prompt.trim()}
                className="w-full indigo-gradient text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {loading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
                {loading ? '匠心构思中...' : '生成染艺方案'}
              </button>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="p-5 bg-white rounded-2xl border border-indigo-50 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Sparkles className="w-12 h-12 text-indigo-900" />
                </div>
                <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">纹样方案</h4>
                <h2 className="text-2xl font-serif-zh font-bold text-indigo-900 mb-4">{result.name}</h2>
                
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-[#B71C1C] bg-red-50 px-2 py-0.5 rounded uppercase mr-2">寓意</span>
                    <p className="text-sm text-indigo-900 mt-1 leading-relaxed">{result.meaning}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase mr-2">核心技法</span>
                    <p className="text-sm text-indigo-900 mt-1 leading-relaxed font-medium">{result.technique}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase mr-2">视觉描述</span>
                    <p className="text-sm text-indigo-900 mt-1 italic leading-relaxed">“{result.visualEffect}”</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setResult(null)}
                className="w-full border-2 border-indigo-100 text-indigo-900 py-3 rounded-2xl font-bold hover:bg-white transition-all"
              >
                尝试其他灵感
              </button>
            </div>
          )}
        </div>
        
        {/* Decorative pattern footer */}
        <div className="h-2 indigo-pattern opacity-30"></div>
      </div>
    </div>
  );
};

export default PatternGenerator;
