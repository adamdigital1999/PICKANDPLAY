
import React, { useState, useEffect, useMemo } from 'react';
import GameCard from '../components/GameCard';
import GameCarousel from '../components/GameCarousel';
import SEO from '../components/SEO';
import { games, articles } from '../constants';
import { Game } from '../types';
import { Filter, X, Download, Newspaper, ArrowLeft, Flame, Calendar, User, ArrowRight } from 'lucide-react';
import { AdBannerDesktop, AdBannerMobile, AdNative } from '../components/AdUnits'; // Import Ad Units

interface HomeProps {
  searchQuery: string;
  query?: string;
  onClearSearch?: () => void;
}

const Home: React.FC<HomeProps> = ({ searchQuery, query }) => {
  const [displayedGames, setDisplayedGames] = useState<Game[]>([]);
  const [visibleCount, setVisibleCount] = useState(20);
  const [currentCategory, setCurrentCategory] = useState('الكل');
  
  useEffect(() => {
    const params = new URLSearchParams(query);
    setCurrentCategory(params.get('category') || 'الكل');
    window.scrollTo(0,0);
  }, [query]);

  useEffect(() => {
    let result = [...games];
    const hash = window.location.hash;
    let effectiveSearch = searchQuery;
    
    if (hash.includes('search?q=')) {
        effectiveSearch = decodeURIComponent(hash.split('search?q=')[1]);
    }

    if (effectiveSearch) {
        const lower = effectiveSearch.toLowerCase();
        result = result.filter(g => g.title.toLowerCase().includes(lower) || g.arabicTitle?.includes(effectiveSearch));
    }
    
    if (currentCategory !== 'الكل') {
        if (currentCategory === 'Emulators') {
            result = result.filter(g => 
                ['PPSSPP', 'PS2', 'PS1', 'Emulator'].includes(g.category) || 
                g.title.toLowerCase().includes('emulator')
            );
        } else {
            result = result.filter(g => g.category === currentCategory);
        }
    }
    
    // Sort: Newest first for main grid
    result.sort((a, b) => new Date(b.lastUpdate || b.releaseDate).getTime() - new Date(a.lastUpdate || a.releaseDate).getTime());
    
    setDisplayedGames(result);
  }, [searchQuery, currentCategory, window.location.hash]);

  const loadMore = () => setVisibleCount(prev => prev + 20);
  const visibleGames = displayedGames.slice(0, visibleCount);
  const handleNav = (url: string) => window.location.hash = url.replace('#', '');

  const featuredGames = useMemo(() => {
      return games.filter(g => g.rating >= 8).sort((a,b) => b.rating - a.rating).slice(0, 5);
  }, []);

  const popularGames = useMemo(() => {
    return [...games].sort((a, b) => (b.downloads || 0) - (a.downloads || 0)).slice(0, 10);
  }, []);

  const quickFilters = ["Action", "Adventure", "Open World", "Racing", "RPG", "Horror", "Sports"];
  const pageTitle = currentCategory === 'الكل' ? 'PickAndPlay - تحميل ألعاب مجانية 2026' : `تحميل ألعاب ${currentCategory} - PickAndPlay`;

  return (
    <div className="min-h-screen pb-24 bg-[#f8fafc] dark:bg-[#020617] animate-fade-in">
      <SEO 
        title={pageTitle}
        description="أضخم مكتبة عربية لتحميل الألعاب بروابط مباشرة."
        keywords={['تحميل العاب', 'العاب 2026', currentCategory]}
      />

      {/* Hero Carousel Container */}
      {!searchQuery && currentCategory === 'الكل' && !window.location.hash.includes('search') && featuredGames.length > 0 && (
          <div className="bg-white dark:bg-[#0b1120] pb-6 border-b border-gray-100 dark:border-white/5 shadow-sm mb-6">
             <GameCarousel games={featuredGames} />
          </div>
      )}

      {/* Top Banner Ad */}
      <AdBannerDesktop />
      <AdBannerMobile />

      <div className="max-w-[1920px] mx-auto px-4 lg:px-8">
        
        {/* Main Content */}
        <div className="w-full">
            {/* Popular Games Section - Vertical Grid as requested */}
            {!searchQuery && currentCategory === 'الكل' && (
                <div className="mb-12">
                     <div className="flex items-center gap-3 mb-6 border-b border-gray-200 dark:border-white/5 pb-4">
                        <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-xl text-orange-600 dark:text-orange-500">
                             <Flame className="w-6 h-6 animate-pulse fill-current" />
                        </div>
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white">الأكثر تحميلاً</h2>
                     </div>
                     {/* Vertical Grid for Popular Games */}
                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
                        {popularGames.map(game => (
                            <GameCard key={game.id} game={game} />
                        ))}
                     </div>
                </div>
            )}

            {/* Native Ad Placement */}
            {!searchQuery && currentCategory === 'الكل' && <AdNative />}

            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 dark:border-white/5 pb-6">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white flex items-center gap-3 mb-4">
                            <div className="bg-brand-600 w-1.5 h-8 rounded-full"></div>
                            {currentCategory === 'الكل' ? 'أحدث الألعاب المضافة' : `تصفح ألعاب ${currentCategory}`}
                        </h2>
                         <div className="flex flex-wrap gap-2">
                            {quickFilters.map(tag => (
                                <button key={tag} onClick={() => handleNav(`#/search?q=${tag}`)} className="px-3 py-1.5 bg-white dark:bg-[#1e293b] hover:bg-brand-600 hover:text-white text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-white/5 rounded-xl text-xs font-bold transition-all">
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                    {currentCategory !== 'الكل' && (
                        <button onClick={() => handleNav('#/')} className="px-5 py-2.5 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-red-100 transition-colors border border-red-100 dark:border-red-500/10">
                            <X size={16} /> إلغاء الفلتر
                        </button>
                    )}
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
                {visibleGames.map((game, idx) => (
                    <GameCard key={game.id} game={game} priority={idx < 10} />
                ))}
            </div>

            {/* Empty State */}
            {visibleGames.length === 0 && (
                <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-[#1e293b] rounded-3xl border border-dashed border-gray-200 dark:border-white/10 text-center w-full">
                    <Filter className="w-12 h-12 text-gray-300 mb-4" />
                    <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2">لا توجد نتائج مطابقة</h3>
                    <p className="text-gray-500 mb-6">جرب البحث بكلمات مختلفة أو تصفح التصنيفات</p>
                    <button onClick={() => handleNav('#/')} className="px-8 py-3 bg-brand-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-brand-500/30 transition-all">عرض جميع الألعاب</button>
                </div>
            )}

            {/* Pagination */}
            {visibleCount < displayedGames.length && (
                <div className="mt-16 text-center">
                    <button onClick={loadMore} className="inline-flex items-center gap-2 px-10 py-4 bg-white dark:bg-[#1e293b] text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 rounded-2xl font-bold hover:shadow-lg transition-all hover:bg-gray-50 dark:hover:bg-white/5 active:scale-95">
                        <Download className="w-5 h-5" />
                        عرض المزيد من الألعاب
                    </button>
                </div>
            )}

            {/* Articles News Style */}
            {!searchQuery && currentCategory === 'الكل' && articles.length > 0 && (
                <div className="mt-20 pt-10 border-t border-gray-200 dark:border-white/5">
                    
                    {/* Bottom Banner */}
                    <AdBannerDesktop />
                    <AdBannerMobile />

                    <div className="flex items-center justify-between mb-8 border-b border-gray-200 dark:border-white/5 pb-4">
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                            <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400">
                                <Newspaper className="w-6 h-6" />
                            </div>
                            أخبار الألعاب ومقالات مختارة
                        </h2>
                        <button onClick={() => handleNav('#/articles')} className="text-brand-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all bg-brand-50 dark:bg-brand-900/10 px-4 py-2 rounded-xl">
                            عرض الأرشيف <ArrowLeft size={16} />
                        </button>
                    </div>
                    {/* Replaced Article Card Design: Same vertical card style as games */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
                        {articles.slice(0, 6).map(article => (
                            <div 
                                key={article.id} 
                                onClick={() => handleNav(`#/articles?id=${article.id}`)} 
                                className="group relative flex flex-col bg-white dark:bg-[#1e293b] rounded-[1.75rem] overflow-hidden border border-gray-100 dark:border-white/5 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-brand-500/10 dark:hover:shadow-black/50 cursor-pointer h-full"
                            >
                                <div className="relative aspect-[3/4] bg-gray-100 dark:bg-gray-800 overflow-hidden">
                                    <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                                    <div className="absolute top-4 right-4 z-20 bg-purple-600 text-white px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-2 font-black text-xs tracking-wider border border-white/20">
                                        <Newspaper size={14} />
                                        <span className="mt-0.5">{article.category}</span>
                                    </div>
                                </div>
                                
                                <div className="p-4 flex flex-col flex-grow">
                                    <h3 className="font-black text-gray-900 dark:text-white text-[1rem] leading-snug line-clamp-2 mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                        {article.title}
                                    </h3>
                                    
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 mb-3 border-b border-gray-100 dark:border-white/5 pb-2">
                                        <Calendar size={10} /> {article.date}
                                        <span className="mx-1">•</span>
                                        <User size={10} /> {article.author}
                                    </div>

                                    <div className="mt-auto">
                                        <button className="w-full py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm bg-gray-100 dark:bg-[#2d3748] text-gray-700 dark:text-gray-200 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 dark:hover:text-white group-hover:shadow-md">
                                            <ArrowRight size={14} className="rotate-180" />
                                            قراءة المقال
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Home;
