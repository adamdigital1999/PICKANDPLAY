
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Download, Sparkles, Star } from 'lucide-react';
import { Game } from '../types';

interface GameCarouselProps {
  games: Game[];
}

const GameCarousel: React.FC<GameCarouselProps> = ({ games }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    if (games.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % games.length);
  }, [games.length]);

  const prevSlide = useCallback(() => {
    if (games.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + games.length) % games.length);
  }, [games.length]);

  useEffect(() => {
    if (!isAutoPlaying || games.length <= 1) return;
    const interval = setInterval(nextSlide, 6000); 
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide, games.length]);

  if (!games || games.length === 0) return null;

  const activeGame = games[currentIndex];
  const isSingle = games.length === 1;

  const handleNavigate = (e: React.MouseEvent, url: string) => {
      e.preventDefault();
      e.stopPropagation();
      // Navigate which triggers App.tsx re-render due to key={hash}
      window.location.hash = url.replace('#', '');
  };

  const getShortDesc = (desc: string) => {
      const plainText = desc.replace(/<[^>]*>?/gm, ''); 
      if (plainText.length <= 150) return plainText;
      return plainText.substring(0, 150) + '...';
  };

  return (
    <div className="max-w-[1920px] mx-auto px-4 lg:px-8 pt-6 pb-4">
        <div 
            className="relative w-full h-[300px] md:h-[500px] bg-gray-900 dark:bg-[#0b1120] rounded-[2rem] overflow-hidden group shadow-xl dark:shadow-2xl dark:shadow-black/60 border border-gray-100 dark:border-white/5 cursor-pointer"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
            onClick={(e) => handleNavigate(e, `#/game/${activeGame.id}`)}
        >
            {/* Image Layer - Fade Effect */}
            <div className="absolute inset-0">
                {games.map((game, index) => (
                    <div 
                        key={game.id}
                        className={`absolute inset-0 transition-all duration-700 ease-in-out ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                    >
                        <img 
                            src={game.image}
                            alt={game.title}
                            className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[3000ms]"
                            loading={index === 0 ? "eager" : "lazy"}
                        />
                        {/* Improved Gradient Overlays */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
                    </div>
                ))}
            </div>

            {/* Content Layer */}
            <div className="relative z-20 h-full px-6 md:px-16 flex flex-col justify-center items-start text-right max-w-4xl pointer-events-none">
                <div key={activeGame.id} className="animate-fade-in space-y-3 md:space-y-6">
                    
                    <div className="flex flex-wrap items-center gap-2 md:gap-3">
                        <span className="bg-brand-600 text-white text-[10px] md:text-xs font-black px-3 py-1 md:py-1.5 rounded-lg uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-brand-500/20">
                            <Sparkles size={12} className="md:w-3.5 md:h-3.5" /> مميز
                        </span>
                        <span className="bg-white/10 backdrop-blur-md text-white text-[10px] md:text-xs font-bold px-3 py-1 md:py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5">
                            {activeGame.category}
                        </span>
                        <span className="bg-yellow-500/90 text-black text-[10px] md:text-xs font-black px-2 py-1 md:py-1.5 rounded-lg flex items-center gap-1">
                            <Star size={10} fill="black" /> {activeGame.rating}
                        </span>
                    </div>

                    <h2 className="text-2xl md:text-5xl lg:text-6xl font-black text-white leading-tight drop-shadow-2xl tracking-tighter line-clamp-2">
                        {activeGame.title}
                    </h2>
                    
                    <p className="hidden md:block text-gray-200 text-sm md:text-lg font-medium leading-relaxed max-w-xl line-clamp-2 opacity-90 drop-shadow-md text-shadow">
                        {getShortDesc(activeGame.description)}
                    </p>

                    <div className="pt-2 md:pt-4 flex items-center gap-4 pointer-events-auto">
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                handleNavigate(e, `#/game/${activeGame.id}`);
                            }}
                            className="inline-flex items-center gap-2 md:gap-3 bg-white text-gray-900 hover:bg-brand-500 hover:text-white px-6 py-3 md:px-10 md:py-4 rounded-xl md:rounded-2xl font-black transition-all hover:-translate-y-1 shadow-2xl hover:shadow-brand-500/40 text-sm md:text-base group/btn"
                        >
                            <Download size={18} className="md:w-5 md:h-5 group-hover/btn:animate-bounce" />
                            <span>تحميل مجاني</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Indicators - Only show if multiple games */}
            {!isSingle && (
                <div className="absolute bottom-6 left-8 flex gap-2 z-30 pointer-events-auto">
                    {games.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }}
                            className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentIndex ? 'bg-brand-500 w-8 shadow-glow' : 'bg-white/30 w-3 hover:bg-white/50'}`}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>
            )}

            {/* Arrows - Only show if multiple games */}
            {!isSingle && (
                <>
                    <button onClick={(e) => { e.stopPropagation(); prevSlide(); }} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 p-3 bg-black/20 hover:bg-brand-600/90 text-white rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all hidden md:block border border-white/5 hover:scale-110 pointer-events-auto"><ChevronLeft size={24} /></button>
                    <button onClick={(e) => { e.stopPropagation(); nextSlide(); }} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 p-3 bg-black/20 hover:bg-brand-600/90 text-white rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all hidden md:block border border-white/5 hover:scale-110 pointer-events-auto"><ChevronRight size={24} /></button>
                </>
            )}
        </div>
    </div>
  );
};

export default GameCarousel;
