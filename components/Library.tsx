import React, { useState } from 'react';
import { REFERENCE_DATA } from '../data';
import { BookOpen, Ruler, Zap, Wrench } from 'lucide-react';

const Library: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  const categories = ['All', ...Array.from(new Set(REFERENCE_DATA.map(i => i.category)))];

  const filteredData = activeCategory === 'All' 
    ? REFERENCE_DATA 
    : REFERENCE_DATA.filter(item => item.category === activeCategory);

  const getIcon = (cat: string) => {
    switch(cat) {
      case 'Measurements': return <Ruler size={16} />;
      case 'Electronics': return <Zap size={16} />;
      default: return <Wrench size={16} />;
    }
  };

  return (
    <div className="h-full bg-stone-100 flex flex-col overflow-hidden">
      <div className="p-8 bg-white border-b border-stone-200 shadow-sm shrink-0">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-serif font-bold text-stone-900 flex items-center gap-3">
              <BookOpen className="text-amber-600" /> Technical Manual
            </h2>
            <p className="text-stone-500 mt-1">Standard Reference Specs for Guitar Repair</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col md:flex-row max-w-6xl mx-auto w-full p-4 md:p-8 gap-8">
        {/* Category Sidebar */}
        <div className="w-full md:w-64 space-y-2 shrink-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition flex items-center justify-between ${
                activeCategory === cat 
                  ? 'bg-stone-800 text-white' 
                  : 'bg-white text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
              {activeCategory === cat && <div className="w-2 h-2 rounded-full bg-amber-500"></div>}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="flex-1 overflow-y-auto pr-2">
          <div className="grid gap-6">
            {filteredData.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition">
                <div className="flex items-center gap-2 mb-3">
                   <span className="p-1.5 bg-stone-100 rounded text-stone-500">{getIcon(item.category)}</span>
                   <span className="text-xs font-bold uppercase text-stone-400 tracking-wider">{item.category}</span>
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-3">{item.title}</h3>
                <div className="bg-stone-50 p-4 rounded-lg border border-stone-100 font-mono text-sm text-stone-700 whitespace-pre-wrap">
                  {item.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Library;
