
import React, { useEffect, useRef } from 'react';
import { X, Moon, Sun, Monitor, Zap, Palette, Battery, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { mode, toggleMode, accent, setAccent, lowSpecMode, toggleLowSpecMode } = useTheme();
  const modalRef = useRef<HTMLDivElement>(null);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const colors = [
    { id: 'teal', color: '#14b8a6', label: 'Teal' },
    { id: 'blue', color: '#3b82f6', label: 'Blue' },
    { id: 'purple', color: '#a855f7', label: 'Purple' },
    { id: 'red', color: '#ef4444', label: 'Red' },
    { id: 'orange', color: '#f97316', label: 'Orange' },
    { id: 'cyan', color: '#06b6d4', label: 'Cyan' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        ref={modalRef}
        className="bg-white dark:bg-dark-card w-full max-w-md rounded-3xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden animate-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/5">
          <h2 className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-2">
            <Monitor className="w-5 h-5 text-brand-500" />
            تخصيص المظهر
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          
          {/* Mode Toggle */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">الوضع</label>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => mode !== 'light' && toggleMode()}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
                  mode === 'light' 
                  ? 'bg-brand-50 border-brand-500 text-brand-700 ring-1 ring-brand-500' 
                  : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Sun className="w-5 h-5" />
                <span className="font-bold text-sm">نهاري</span>
              </button>
              <button 
                onClick={() => mode !== 'dark' && toggleMode()}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
                  mode === 'dark' 
                  ? 'bg-brand-900/20 border-brand-500 text-brand-400 ring-1 ring-brand-500' 
                  : 'bg-dark-800 border-white/5 text-gray-400 hover:bg-dark-700'
                }`}
              >
                <Moon className="w-5 h-5" />
                <span className="font-bold text-sm">ليلي</span>
              </button>
            </div>
          </div>

          {/* Color Picker */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Palette className="w-4 h-4" />
              لون الواجهة
            </label>
            <div className="flex flex-wrap gap-3">
              {colors.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setAccent(c.id as any)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 focus:outline-none ring-2 ring-offset-2 dark:ring-offset-dark-card ${accent === c.id ? 'ring-brand-500 scale-110' : 'ring-transparent'}`}
                  style={{ backgroundColor: c.color }}
                  title={c.label}
                  aria-label={`Select ${c.label} color`}
                >
                  {accent === c.id && <Check className="w-5 h-5 text-white drop-shadow-md" />}
                </button>
              ))}
            </div>
          </div>

          {/* Performance Settings */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4" />
              الأداء
            </label>
            <button
                onClick={toggleLowSpecMode}
                className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                    lowSpecMode 
                    ? 'bg-green-50 dark:bg-green-900/10 border-green-500/50' 
                    : 'bg-gray-50 dark:bg-dark-800 border-gray-200 dark:border-white/5'
                }`}
            >
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${lowSpecMode ? 'bg-green-100 text-green-600' : 'bg-gray-200 dark:bg-dark-700 text-gray-500'}`}>
                        <Battery className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                        <div className="font-bold text-gray-900 dark:text-white text-sm">وضع توفير البيانات</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                            تقليل جودة الصور وإيقاف الفيديوهات التلقائية.
                        </div>
                    </div>
                </div>
                <div className={`w-12 h-6 rounded-full p-1 transition-colors ${lowSpecMode ? 'bg-green-500' : 'bg-gray-300 dark:bg-zinc-700'}`}>
                    <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${lowSpecMode ? 'translate-x-0' : '-translate-x-6'}`}></div>
                </div>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
