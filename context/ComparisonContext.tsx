
import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { Game } from '../types';
import { AlertCircle, X, CheckCircle2 } from 'lucide-react';

interface ComparisonContextType {
  selectedGames: Game[];
  addToCompare: (game: Game) => void;
  removeFromCompare: (gameId: string) => void;
  isInCompare: (gameId: string) => boolean;
  clearCompare: () => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export const ComparisonProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedGames, setSelectedGames] = useState<Game[]>([]);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = useCallback((message: string, type: 'success' | 'error') => {
      setToast({ message, type });
  }, []);

  const addToCompare = (game: Game) => {
    try {
        if (selectedGames.length >= 4) {
          showToast("يمكنك مقارنة 4 ألعاب كحد أقصى", 'error');
          return;
        }
        
        if (selectedGames.some(g => g.id === game.id)) {
            showToast("اللعبة موجودة بالفعل في المقارنة", 'error');
            return;
        }

        setSelectedGames(prev => [...prev, game]);
        showToast("تمت إضافة اللعبة للمقارنة بنجاح", 'success');
    } catch (error) {
        console.error("Failed to add game to comparison:", error);
        showToast("عذراً، حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.", 'error');
    }
  };

  const removeFromCompare = (gameId: string) => {
    setSelectedGames(selectedGames.filter(g => g.id !== gameId));
    showToast("تمت إزالة اللعبة من المقارنة", 'success');
  };

  const isInCompare = (gameId: string) => {
    return selectedGames.some(g => g.id === gameId);
  };

  const clearCompare = () => {
    setSelectedGames([]);
    showToast("تم مسح قائمة المقارنة", 'success');
  };

  return (
    <ComparisonContext.Provider value={{ selectedGames, addToCompare, removeFromCompare, isInCompare, clearCompare, showToast }}>
      {children}
      {/* Toast Notification */}
      <div 
        className={`fixed top-24 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 transform ${toast ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
      >
        <div className={`backdrop-blur-md text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border cursor-pointer transition-colors ${
            toast?.type === 'error' 
            ? 'bg-red-500/90 border-red-400 hover:bg-red-600' 
            : 'bg-emerald-500/90 border-emerald-400 hover:bg-emerald-600'
        }`} onClick={() => setToast(null)}>
            {toast?.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
            <span className="font-bold text-sm">{toast?.message}</span>
            <X className="w-4 h-4 opacity-75 hover:opacity-100" />
        </div>
      </div>
    </ComparisonContext.Provider>
  );
};

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
};
