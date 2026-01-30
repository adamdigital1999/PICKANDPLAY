
import React, { useState, useRef, useEffect } from 'react';
import { Download, Star, Monitor, Smartphone, Disc, Gamepad2, Globe, Laptop, HardDrive, Calendar, RefreshCw, Zap, AlertTriangle, Check, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
  priority?: boolean;
}

const getCategoryStyles = (category: string) => {
    const l = category.toLowerCase();
    if (l.includes('pc')) return { bg: 'bg-blue-600', shadow: 'shadow-blue-500/40', icon: Monitor, text: 'PC' };
    if (l.includes('ps5')) return { bg: 'bg-[#2e6db4]', shadow: 'shadow-[#2e6db4]/40', icon: Disc, text: 'PS5' };
    if (l.includes('ps')) return { bg: 'bg-[#003791]', shadow: 'shadow-[#003791]/40', icon: Gamepad2, text: 'PS4/3' };
    if (l.includes('apk')) return { bg: 'bg-emerald-600', shadow: 'shadow-emerald-500/40', icon: Smartphone, text: 'APK' };
    if (l.includes('html5')) return { bg: 'bg-orange-500', shadow: 'shadow-orange-500/40', icon: Globe, text: 'WEB' };
    if (l.includes('emu')) return { bg: 'bg-purple-600', shadow: 'shadow-purple-500/40', icon: Laptop, text: 'EMU' };
    return { bg: 'bg-zinc-700', shadow: 'shadow-zinc-500/40', icon: Gamepad2, text: category };
};

const GameCard: React.FC<GameCardProps> = React.memo(({ game, priority = false }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [showConfirm, setShowConfirm] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  
  const { bg, shadow, icon: PlatformIcon, text } = getCategoryStyles(game.category);
  const isPlayable = game.category === 'HTML5';
  
  const displayDate = game.lastUpdate || game.releaseDate;
  const isNew = (new Date().getTime() - new Date(displayDate).getTime()) / (1000 * 3600 * 24) < 60;

  useEffect(() => {
    if (priority) return;
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            setShouldLoad(true);
            observer.disconnect();
        }
    });
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [priority]);

  const formattedDate = new Date(displayDate).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' });

  const handleDownloadInit = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setShowConfirm(true);
  };

  const proceedToDownload = () => {
      setShowConfirm(false);
      navigate(`/game/${game.id}`);
      setTimeout(() => {
          const element = document.getElementById('download-cta');
          if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 800);
  };

  return (
    <>
        {/* Confirmation Modal */}
        {showConfirm && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in" onClick={(e) => e.stopPropagation()}>
                <div className="bg-white dark:bg-[#1e293b] rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-gray-100 dark:border-white/10 transform scale-100 animate-slide-up">
                    <div className="flex items-center gap-3 mb-4 text-brand-600 dark:text-brand-400">
                        <Download className="w-8 h-8" />
                        <h3 className="text-lg font-black text-gray-900 dark:text-white">تحميل سريع</h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 font-medium text-sm mb-6 leading-relaxed">
                        أنت على وشك الانتقال لصفحة تحميل لعبة <span className="font-bold text-brand-600">{game.title}</span> مباشرة.
                    </p>
                    <div className="flex gap-3">
                        <button onClick={proceedToDownload} className="flex-1 bg-brand-600 hover:bg-brand-500 text-white py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                            <Check size={18} /> تحميل الآن
                        </button>
                        <button onClick={() => setShowConfirm(false)} className="flex-1 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 py-2.5 rounded-xl font-bold hover:bg-gray-200 dark:hover:bg-white/10 transition-colors">
                            إلغاء
                        </button>
                    </div>
                </div>
            </div>
        )}

        <div 
            ref={cardRef}
            className="group relative flex flex-col bg-white dark:bg-[#1e293b] rounded-[1.5rem] overflow-hidden border border-gray-100 dark:border-white/5 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-brand-500/10 dark:hover:shadow-black/50 h-full"
        >
            <Link to={`/game/${game.id}`} className="block relative aspect-[3/4] bg-gray-100 dark:bg-gray-800 overflow-hidden cursor-pointer">
                {shouldLoad && (
                    <img 
                        src={game.image} 
                        alt={game.title}
                        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                        onLoad={() => setIsLoaded(true)}
                        loading={priority ? "eager" : "lazy"}
                    />
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

                <div className={`absolute top-3 right-3 z-20 ${bg} text-white px-2.5 py-1 rounded-lg shadow-lg flex items-center gap-1.5 font-black text-[10px] tracking-wide transform transition-transform group-hover:scale-105`}>
                    <PlatformIcon size={12} strokeWidth={3} />
                    <span className="mt-0.5 font-brand">{text}</span>
                </div>

                {isNew && (
                    <div className="absolute top-3 left-3 z-20 bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-lg flex items-center gap-1 animate-pulse border border-white/20">
                        <Zap size={10} fill="currentColor" /> جديد
                    </div>
                )}

                <div className="absolute bottom-3 right-3 left-3 z-20 flex justify-between items-end">
                     <div className="flex flex-col gap-1">
                        <div className="bg-black/60 backdrop-blur-md text-white px-2 py-0.5 rounded-md flex items-center gap-1.5 text-[10px] font-bold border border-white/10 w-fit">
                            <HardDrive size={10} className="text-brand-400" />
                            <span dir="ltr">{game.size}</span>
                        </div>
                        <div className="bg-yellow-500/90 backdrop-blur-md text-black px-2 py-0.5 rounded-md flex items-center gap-1 text-[10px] font-black w-fit">
                            <Star size={10} fill="black" />
                            <span>{game.rating}</span>
                        </div>
                     </div>
                </div>
            </Link>

            <div className="p-3.5 flex flex-col flex-grow relative">
                <Link to={`/game/${game.id}`} className="block">
                    <h3 className="font-black text-gray-900 dark:text-white text-[0.95rem] leading-snug line-clamp-2 mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" title={game.title}>
                        {game.title}
                    </h3>
                </Link>

                <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 mb-3">
                     {game.lastUpdate ? <RefreshCw size={10} /> : <Calendar size={10} />}
                     <span>{formattedDate}</span>
                </div>
                
                <div className="mt-auto grid grid-cols-4 gap-2">
                    <Link 
                        to={`/game/${game.id}`}
                        className="col-span-3 py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm bg-gray-100 dark:bg-[#2d3748] text-gray-700 dark:text-gray-200 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 dark:hover:text-white group-hover:shadow-md"
                    >
                        {isPlayable ? 'لعب' : 'التفاصيل'}
                        <ArrowRight size={12} className="rtl:rotate-180" />
                    </Link>
                    <button 
                        onClick={handleDownloadInit}
                        className="col-span-1 flex items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 dark:hover:text-white transition-all shadow-sm border border-brand-100 dark:border-brand-500/20"
                        title="تحميل سريع"
                    >
                        <Download size={14} />
                    </button>
                </div>
            </div>
        </div>
    </>
  );
});

export default GameCard;
