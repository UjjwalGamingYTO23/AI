
import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { BlockType } from '../types';
import { askGeminiAboutMinecraft } from '../services/geminiService';

export const HUD = () => {
  const activeTexture = useStore((state) => state.texture);
  const setTexture = useStore((state) => state.setTexture);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const textures: BlockType[] = ['grass', 'dirt', 'stone', 'wood', 'glass', 'leaf'];

  useEffect(() => {
    const handleNumberKeys = (e: KeyboardEvent) => {
      const num = parseInt(e.key);
      if (num >= 1 && num <= textures.length) {
        setTexture(textures[num - 1]);
      }
    };
    window.addEventListener('keydown', handleNumberKeys);
    return () => window.removeEventListener('keydown', handleNumberKeys);
  }, []);

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    setLoading(true);
    const result = await askGeminiAboutMinecraft(aiQuery);
    setAiResponse(result.text);
    setSources(result.sources);
    setLoading(false);
  };

  return (
    <>
      {/* Minecraft Crosshair */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10">
        <div className="w-4 h-0.5 bg-white opacity-80 shadow-sm"></div>
        <div className="w-0.5 h-4 bg-white opacity-80 -mt-2.25 ml-1.75 shadow-sm"></div>
      </div>

      {/* Minecraft Hotbar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-end h-16 z-20">
        <div className="flex bg-[#8b8b8b] border-4 border-[#373737] shadow-xl overflow-hidden rounded-sm">
          {textures.map((t, i) => (
            <div
              key={t}
              onClick={() => setTexture(t)}
              className={`relative w-14 h-14 flex items-center justify-center cursor-pointer transition-all border-4 ${
                activeTexture === t ? 'border-white bg-[#ababab]' : 'border-transparent hover:bg-white/10'
              }`}
            >
              <div 
                className="w-10 h-10 shadow-inner" 
                style={{ 
                  backgroundColor: t === 'grass' ? '#5e9b33' : 
                                   t === 'dirt' ? '#795548' : 
                                   t === 'stone' ? '#9e9e9e' : 
                                   t === 'wood' ? '#5d4037' : 
                                   t === 'leaf' ? '#2e7d32' : '#e1f5fe' 
                }}
              ></div>
              <span className="absolute bottom-0 right-1 text-[10px] text-white font-bold drop-shadow-lg">{i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Wiki Sidebar - Stylized */}
      <div className="fixed right-6 top-6 w-80 max-h-[70vh] bg-[#313131] border-4 border-[#121212] p-4 text-white flex flex-col gap-4 overflow-y-auto z-20 shadow-2xl rounded-sm">
        <div className="flex items-center gap-2 border-b-2 border-green-600 pb-2">
            <div className="w-3 h-3 bg-green-500 animate-pulse"></div>
            <h2 className="text-[12px] uppercase tracking-wider text-green-400">MineGPT Wiki</h2>
        </div>
        
        <form onSubmit={handleAiAsk} className="flex flex-col gap-2">
          <input
            type="text"
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            placeholder="Ask anything about Minecraft..."
            className="bg-[#1e1e1e] text-[10px] p-3 border-2 border-[#545454] focus:outline-none focus:border-green-500 placeholder:text-gray-600"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="bg-[#3c8527] border-b-4 border-[#1d4d0f] active:border-b-0 active:translate-y-1 text-[10px] p-2 font-bold disabled:opacity-50 transition-all uppercase"
          >
            {loading ? 'Searching...' : 'Craft Answer'}
          </button>
        </form>

        {aiResponse && (
          <div className="text-[10px] leading-relaxed animate-in slide-in-from-right-2">
            <div className="p-3 bg-[#1e1e1e] border border-gray-700 rounded-sm">
                <p className="text-gray-400 mb-2 border-b border-gray-800 pb-1">RESULT:</p>
                <p>{aiResponse}</p>
            </div>
            {sources.length > 0 && (
              <div className="mt-3">
                <p className="text-[8px] text-gray-500 mb-2 uppercase tracking-widest">External Sources:</p>
                <div className="flex flex-col gap-1">
                    {sources.map((s, idx) => s.web && (
                    <a key={idx} href={s.web.uri} target="_blank" rel="noreferrer" className="block text-[8px] text-blue-400 bg-blue-900/10 p-1 truncate hover:underline border border-blue-900/30">
                        {s.web.title}
                    </a>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Control Map */}
      <div className="fixed top-6 left-6 text-[10px] text-white bg-black/60 p-4 border-2 border-[#545454] pointer-events-none rounded-sm shadow-lg">
        <p className="text-green-400 mb-2 border-b border-gray-700 pb-1">CONTROLS</p>
        <p className="mb-1">WASD : MOVE</p>
        <p className="mb-1">SPACE : JUMP</p>
        <p className="mb-1 text-yellow-400">LEFT CLICK : BREAK</p>
        <p className="mb-1 text-blue-400">RIGHT CLICK : PLACE</p>
        <p className="mb-1">1-6 : HOTBAR</p>
        <p>ESC : MOUSE UNLOCK</p>
      </div>
    </>
  );
};
