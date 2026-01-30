
import React from 'react';
import { Home, Search, Gamepad2, Settings, Heart } from 'lucide-react';

interface BottomNavProps {
  onOpenSettings: () => void;
  onOpenSearch: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ onOpenSettings, onOpenSearch }) => {
  const currentHash = window.location.hash || '#/';
  const isActive = (path: string) => {
    if (path === '/' && (currentHash === '#/' || currentHash === '')) return true;
    return currentHash.startsWith(`#${path}`);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 md:hidden z-50 flex items-center justify-around px-2 backdrop-blur-lg bg-white/95 dark:bg-[#0b1120]/95 border-t border-gray-200 dark:border-white/10 shadow-[0_-5px_20px_rgba(0,0,0,0.1)]">
      <a 
        href="#/" 
        aria-label="Home"
        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all active:scale-95 ${isActive('/') ? 'text-brand-600 dark:text-brand-500' : 'text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-bold">الرئيسية</span>
      </a>
      
      <button 
        className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-all active:scale-95"
        onClick={onOpenSearch} 
        aria-label="Search"
      >
        <Search className="w-5 h-5" />
        <span className="text-[10px] font-bold">بحث</span>
      </button>

      <div className="relative -top-5">
         <a 
            href="#/" 
            aria-label="Games"
            className="w-14 h-14 bg-brand-600 dark:bg-brand-500 rounded-full flex items-center justify-center shadow-lg dark:shadow-neon border-4 border-white dark:border-[#0b1120] text-white transition-transform active:scale-90 ring-1 ring-gray-100 dark:ring-white/10"
         >
            <Gamepad2 className="w-7 h-7" />
         </a>
      </div>

      <a 
        href="#/compare" 
        aria-label="Compare"
        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all active:scale-95 ${isActive('/compare') ? 'text-brand-600 dark:text-brand-500' : 'text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
      >
        <Heart className="w-5 h-5" />
        <span className="text-[10px] font-bold">المفضلة</span>
      </a>

      <button 
        className="flex flex-col items-center gap-1 p-2 rounded-xl text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-all active:scale-95"
        onClick={onOpenSettings}
        aria-label="Settings"
      >
        <Settings className="w-5 h-5" />
        <span className="text-[10px] font-bold">إعدادات</span>
      </button>
    </div>
  );
};

export default BottomNav;
