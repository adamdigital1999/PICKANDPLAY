import React from 'react';
import { Scale, X, ArrowLeft } from 'lucide-react';
import { useComparison } from '../context/ComparisonContext';

const ComparisonFloatingBar: React.FC = () => {
  const { selectedGames, clearCompare, removeFromCompare } = useComparison();

  if (selectedGames.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-4 animate-slide-up">
      <div className="max-w-4xl mx-auto bg-zinc-900/95 backdrop-blur-md border border-cyan-500/30 rounded-2xl shadow-2xl shadow-black p-4 flex items-center justify-between">
        
        <div className="flex items-center gap-4 overflow-x-auto hide-scrollbar">
          <div className="flex items-center gap-2 text-white font-bold whitespace-nowrap pl-4 border-l border-zinc-700">
            <div className="p-2 bg-cyan-500 rounded-lg">
                <Scale className="w-5 h-5 text-zinc-900" />
            </div>
            <span className="hidden sm:inline">المقارنة</span>
            <span className="bg-zinc-800 px-2 py-0.5 rounded text-sm text-cyan-400">
              {selectedGames.length}/4
            </span>
          </div>

          <div className="flex gap-2">
            {selectedGames.map(game => (
              <div key={game.id} className="relative group shrink-0">
                <img 
                  src={game.image} 
                  alt={game.title} 
                  className="w-12 h-12 rounded-lg object-cover border border-zinc-700" 
                />
                <button 
                  onClick={() => removeFromCompare(game.id)}
                  aria-label={`Remove ${game.title} from comparison`}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 mr-4 shrink-0">
          <button 
            onClick={clearCompare}
            className="text-zinc-400 text-xs font-bold hover:text-white transition-colors hidden sm:block"
          >
            مسح الكل
          </button>
          <a 
            href="#/compare"
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-bold py-2.5 px-6 rounded-xl transition-all hover:shadow-lg hover:shadow-cyan-500/20 active:scale-95 text-sm"
          >
            <span>بدء المقارنة</span>
            <ArrowLeft className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ComparisonFloatingBar;