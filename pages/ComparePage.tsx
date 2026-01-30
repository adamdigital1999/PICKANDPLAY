
import React, { useEffect, useMemo } from 'react';
import { useComparison } from '../context/ComparisonContext';
import { X, AlertTriangle, Zap, Download, Scale, Cpu, HardDrive, Monitor, Save, Star, CheckCircle, Trash2 } from 'lucide-react';
import { SystemRequirements } from '../types';

const ComparePage: React.FC = () => {
  const { selectedGames, removeFromCompare, addToCompare, showToast, clearCompare } = useComparison();

  // Helper to parse numeric values from strings like "16 GB"
  const parseSize = (val?: string) => {
      if (!val) return 0;
      const cleanVal = val.toLowerCase().replace(/[^0-9.]/g, '');
      const num = parseFloat(cleanVal);
      if (isNaN(num)) return 0;
      
      if (val.toLowerCase().includes('tb')) return num * 1024;
      if (val.toLowerCase().includes('mb')) return num / 1024;
      return num; // Default GB
  };

  const handleSaveComparison = () => {
      if (selectedGames.length === 0) return;
      localStorage.setItem('saved_comparison', JSON.stringify(selectedGames));
      showToast('تم حفظ المقارنة بنجاح للرجوع إليها لاحقاً', 'success');
  };

  const handleLoadComparison = () => {
      const saved = localStorage.getItem('saved_comparison');
      if (saved) {
          const games = JSON.parse(saved);
          clearCompare();
          games.forEach((g: any) => addToCompare(g));
          showToast('تم استرجاع المقارنة المحفوظة', 'success');
      } else {
          showToast('لا توجد مقارنة محفوظة مسبقاً', 'error');
      }
  };

  // Logic to find the "best" spec values among selected games
  const bestSpecs = useMemo(() => {
    if (selectedGames.length < 2) return {};

    const ramValues = selectedGames.map(g => parseSize(g.recReqs?.memory));
    const maxRam = Math.max(...ramValues);

    const storageValues = selectedGames.map(g => parseSize(g.recReqs?.storage));
    const maxStorage = Math.max(...storageValues); // Or min storage? Usually bigger game = more content, let's stick to highlighting the "Heaviest" game as per user request to highlight "if game A has more RAM"

    return {
        ram: maxRam,
        storage: maxStorage
    };
  }, [selectedGames]);

  if (selectedGames.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center text-center px-4 bg-gray-50 dark:bg-zinc-950">
        <div className="bg-gray-200 dark:bg-zinc-900/50 p-8 rounded-full mb-6 ring-1 ring-gray-300 dark:ring-zinc-800 animate-pulse-slow">
            <Scale className="w-16 h-16 text-gray-500 dark:text-zinc-600" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4">لا توجد ألعاب للمقارنة</h2>
        <p className="text-gray-600 dark:text-zinc-400 mb-8 max-w-md">قم بإضافة ألعاب من الصفحة الرئيسية لمقارنة المواصفات والمتطلبات جنباً إلى جنب.</p>
        <div className="flex gap-4 flex-wrap justify-center">
            <a 
                href="#/"
                className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-bold rounded-xl transition-all hover:scale-105 shadow-lg shadow-cyan-500/30"
            >
                تصفح الألعاب
            </a>
            <button 
                onClick={handleLoadComparison}
                className="px-8 py-3 bg-white dark:bg-zinc-800 text-gray-700 dark:text-white font-bold rounded-xl border border-gray-200 dark:border-white/10 hover:bg-gray-50"
            >
                استرجاع محفوظة
            </button>
        </div>
      </div>
    );
  }

  const SpecCard = ({ icon: Icon, label, value, isBest, colorClass = "text-gray-600 dark:text-zinc-400" }: { icon: any, label: string, value: string, isBest?: boolean, colorClass?: string }) => (
    <div className={`p-3 rounded-xl border transition-all h-full flex flex-col gap-1 shadow-sm dark:shadow-none ${isBest ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-500/30 scale-[1.02] ring-1 ring-green-500/20' : 'bg-white dark:bg-zinc-900/60 border-gray-200 dark:border-zinc-800'}`}>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-500 dark:text-zinc-500 uppercase tracking-wide">
                <Icon className="w-3 h-3" />
                {label}
            </div>
            {isBest && <CheckCircle className="w-3 h-3 text-green-600 dark:text-green-400 animate-bounce" />}
        </div>
        <div className={`text-sm font-bold break-words mt-1 ${isBest ? 'text-green-700 dark:text-green-400 font-black' : colorClass}`} dir="ltr">
            {value}
        </div>
    </div>
  );

  const renderSpecsBlock = (type: 'min' | 'rec', reqs: SystemRequirements, gameId: string) => {
      const currentMem = parseSize(reqs.memory);
      const currentStorage = parseSize(reqs.storage);
      
      const isBestRam = type === 'rec' && currentMem > 0 && currentMem === bestSpecs.ram;
      const isBestStorage = type === 'rec' && currentStorage > 0 && currentStorage === bestSpecs.storage;
      
      return (
        <div className="grid grid-cols-1 gap-2.5">
            <SpecCard icon={Monitor} label="نظام التشغيل" value={reqs.os} />
            <SpecCard icon={Cpu} label="المعالج" value={reqs.processor || 'N/A'} />
            <SpecCard icon={Save} label="الذاكرة" value={reqs.memory || 'N/A'} isBest={isBestRam} colorClass="text-gray-800 dark:text-zinc-200" />
            <SpecCard icon={Zap} label="كرت الشاشة" value={reqs.graphics || 'N/A'} />
            <SpecCard icon={HardDrive} label="التخزين" value={reqs.storage || 'N/A'} isBest={isBestStorage} />
        </div>
      );
  };

  const renderRow = (label: string | React.ReactNode, renderCell: (game: any) => React.ReactNode, highlight = false) => (
    <div className={`grid grid-cols-[140px_repeat(${selectedGames.length},minmax(250px,1fr))] border-b border-gray-200 dark:border-zinc-800/50 hover:bg-gray-50 dark:hover:bg-zinc-900/30 transition-colors`}>
      <div className={`p-4 flex items-center gap-2 font-bold text-sm ${highlight ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-zinc-900/50' : 'text-gray-600 dark:text-zinc-500'}`}>
        {label}
      </div>
      {selectedGames.map(game => (
        <div key={game.id} className={`p-4 flex items-center text-sm ${highlight ? 'bg-cyan-50/50 dark:bg-zinc-900/20' : ''}`}>
          {renderCell(game)}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen pb-20 pt-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50 dark:bg-zinc-950">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
            <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
                <Scale className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
            </div>
            <div>
                <h1 className="text-3xl font-black text-gray-900 dark:text-white">مقارنة الألعاب</h1>
                <p className="text-gray-500 dark:text-zinc-400 text-sm">المواصفات الأقوى مميزة باللون <span className="text-green-600 font-bold">الأخضر</span></p>
            </div>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={handleSaveComparison}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm font-bold text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors shadow-sm"
            >
                <Save className="w-4 h-4" />
                حفظ
            </button>
            <button 
                onClick={clearCompare}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-500/20 rounded-xl text-sm font-bold text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
            >
                <Trash2 className="w-4 h-4" />
                مسح
            </button>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xl dark:shadow-2xl overflow-x-auto custom-scrollbar">
        <div className="min-w-max">
            {/* Header Row */}
            <div className="grid grid-cols-[140px_repeat(4,minmax(250px,1fr))] bg-gray-50 dark:bg-zinc-950/50">
                <div className="p-4 flex items-center justify-center border-b border-gray-200 dark:border-zinc-800">
                    <span className="text-xs font-bold text-gray-500 dark:text-zinc-500 uppercase tracking-widest">الخصائص</span>
                </div>
                {selectedGames.map(game => (
                    <div key={game.id} className="p-4 border-b border-gray-200 dark:border-zinc-800 relative group">
                        <button 
                            onClick={() => removeFromCompare(game.id)}
                            className="absolute top-2 left-2 p-1.5 bg-gray-200 dark:bg-zinc-800 hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-500/20 dark:hover:text-red-500 text-gray-500 dark:text-zinc-500 rounded-lg transition-colors z-10"
                            title="إزالة"
                            aria-label={`Remove ${game.title} from comparison`}
                        >
                            <X className="w-4 h-4" />
                        </button>
                        <div className="aspect-video rounded-lg overflow-hidden mb-3 border border-gray-200 dark:border-zinc-700 shadow-md group-hover:border-cyan-500/50 transition-colors">
                            <img src={game.image} alt={game.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1 truncate" title={game.title}>{game.title}</h3>
                        <p className="text-xs text-gray-500 dark:text-zinc-500 font-cairo">{game.arabicTitle}</p>
                    </div>
                ))}
                {/* Fill remaining columns if less than 4 games */}
                {[...Array(4 - selectedGames.length)].map((_, i) => (
                     <div key={`empty-${i}`} className="p-4 border-b border-gray-200 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-950/20 hidden lg:block"></div>
                ))}
            </div>

            {/* General Info */}
            {renderRow('التصنيف', (g) => <span className="text-yellow-600 dark:text-yellow-500 font-bold flex items-center gap-1"><Star className="w-3 h-3 fill-current" /> {g.rating}</span>)}
            {renderRow('النوع', (g) => <span className="text-gray-700 dark:text-zinc-300 bg-gray-200 dark:bg-zinc-800 px-2 py-0.5 rounded text-xs">{g.category}</span>)}
            {renderRow('تاريخ الإصدار', (g) => {
                const date = new Date(g.releaseDate);
                const formattedDate = date.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
                return <span className="font-mono text-gray-600 dark:text-zinc-400 text-xs">{formattedDate}</span>;
            })}
            {renderRow('الحجم', (g) => <span dir="ltr" className="font-mono text-gray-800 dark:text-white bg-gray-200 dark:bg-zinc-800 px-2 py-1 rounded text-xs">{g.size}</span>)}

            {/* Compact Requirements Row */}
            <div className="grid grid-cols-[140px_repeat(4,minmax(250px,1fr))] border-t border-gray-200 dark:border-zinc-800">
                {/* Label Column */}
                <div className="border-b border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/50 p-4">
                     <div className="flex flex-col gap-2 h-full justify-center">
                        <div className="flex items-center gap-2 text-red-500 dark:text-red-400 font-bold text-sm mb-4">
                            <AlertTriangle className="w-4 h-4" />
                            الحد الأدنى
                        </div>
                        <div className="w-full h-px bg-gray-200 dark:bg-zinc-800 my-4"></div>
                        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm mt-4">
                             <Zap className="w-4 h-4" />
                            الموصى بها
                        </div>
                     </div>
                </div>

                {/* Game Columns */}
                {selectedGames.map(game => (
                    <div key={game.id} className="p-4 border-b border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-900/10 transition-colors">
                        <div className="space-y-6">
                            {/* Minimum */}
                            <div className="space-y-2">
                                <h4 className="text-xs font-bold text-red-500/70 dark:text-red-400/70 mb-2 lg:hidden">الحد الأدنى</h4>
                                {renderSpecsBlock('min', game.minReqs, game.id)}
                            </div>
                            
                            <div className="w-full h-px bg-gray-200 dark:bg-zinc-800/50"></div>
                            
                            {/* Recommended */}
                            <div className="space-y-2">
                                <h4 className="text-xs font-bold text-emerald-600/70 dark:text-emerald-400/70 mb-2 lg:hidden">الموصى بها</h4>
                                {renderSpecsBlock('rec', game.recReqs, game.id)}
                            </div>
                        </div>
                    </div>
                ))}
                 {/* Fill remaining columns */}
                {[...Array(4 - selectedGames.length)].map((_, i) => (
                     <div key={`empty-req-${i}`} className="p-4 border-b border-gray-200 dark:border-zinc-800 bg-gray-50/20 dark:bg-zinc-950/20 hidden lg:block"></div>
                ))}
            </div>

             {/* Action Row */}
            <div className="grid grid-cols-[140px_repeat(4,minmax(250px,1fr))] bg-gray-50/50 dark:bg-zinc-950/30 border-t border-gray-200 dark:border-zinc-800 mt-0">
                <div className="p-4"></div>
                {selectedGames.map(game => (
                    <div key={game.id} className="p-4">
                         <a 
                            href={`#/game/${game.id}`}
                            className="w-full flex items-center justify-center gap-2 bg-gray-800 dark:bg-zinc-800 hover:bg-cyan-600 dark:hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 border border-gray-700 dark:border-zinc-700 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 group"
                        >
                            <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                            <span>تحميل</span>
                        </a>
                    </div>
                ))}
                 {[...Array(4 - selectedGames.length)].map((_, i) => (
                     <div key={`empty-action-${i}`} className="p-4 bg-gray-50/20 dark:bg-zinc-950/20 hidden lg:block"></div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ComparePage;
