import React, { useState } from 'react';
import Workbench from './components/Workbench';
import Training from './components/Training';
import Library from './components/Library';
import { Hammer, GraduationCap, Book, Guitar } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'workbench' | 'training' | 'library'>('workbench');

  return (
    <div className="h-screen w-full flex bg-stone-900 overflow-hidden">
      {/* Sidebar Navigation */}
      <div className="w-20 md:w-64 bg-stone-900 flex flex-col border-r border-stone-800 shrink-0 transition-all">
        <div className="h-20 flex items-center justify-center md:justify-start md:px-6 border-b border-stone-800">
          <Guitar className="text-amber-600 w-8 h-8" />
          <div className="hidden md:block ml-3">
            <span className="font-serif text-amber-50 text-xl font-bold tracking-tight block leading-none">
              Luthier
            </span>
            <span className="text-stone-500 text-xs uppercase tracking-widest font-bold">Workbench</span>
          </div>
        </div>

        <nav className="flex-1 py-6 space-y-2">
          <button
            onClick={() => setActiveTab('workbench')}
            className={`w-full flex items-center px-4 md:px-6 py-3 transition-colors ${
              activeTab === 'workbench' 
                ? 'bg-stone-800 text-amber-500 border-r-4 border-amber-500' 
                : 'text-stone-400 hover:text-stone-100 hover:bg-stone-800'
            }`}
          >
            <Hammer size={24} />
            <span className="hidden md:block ml-4 font-medium">Job Board</span>
          </button>

          <button
            onClick={() => setActiveTab('library')}
            className={`w-full flex items-center px-4 md:px-6 py-3 transition-colors ${
              activeTab === 'library' 
                ? 'bg-stone-800 text-amber-500 border-r-4 border-amber-500' 
                : 'text-stone-400 hover:text-stone-100 hover:bg-stone-800'
            }`}
          >
            <Book size={24} />
            <span className="hidden md:block ml-4 font-medium">Reference</span>
          </button>

          <button
            onClick={() => setActiveTab('training')}
            className={`w-full flex items-center px-4 md:px-6 py-3 transition-colors ${
              activeTab === 'training' 
                ? 'bg-stone-800 text-amber-500 border-r-4 border-amber-500' 
                : 'text-stone-400 hover:text-stone-100 hover:bg-stone-800'
            }`}
          >
            <GraduationCap size={24} />
            <span className="hidden md:block ml-4 font-medium">Quiz Mode</span>
          </button>
        </nav>

        <div className="p-4 md:p-6 border-t border-stone-800">
          <div className="text-xs text-stone-600 text-center md:text-left">
            <p className="hidden md:block">v2.0.0 Static</p>
            <p className="mt-1">Practice Mode</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-hidden bg-stone-100 relative">
        {activeTab === 'workbench' && <Workbench />}
        {activeTab === 'training' && <Training />}
        {activeTab === 'library' && <Library />}
      </main>
    </div>
  );
};

export default App;
