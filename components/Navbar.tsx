
import React, { useState, useEffect, useRef } from 'react';
import { Search, Gamepad2, Menu, ChevronDown, Scale, Monitor, Smartphone, Disc, Zap, Newspaper, Settings, X, ArrowLeft, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { games, articles } from '../constants';
import { Game, Article } from '../types';
import { useComparison } from '../context/ComparisonContext';

interface NavbarProps {
  onSearch: (query: string) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (isOpen: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
    onSearch, 
    setIsSettingsOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { selectedGames } = useComparison();
  const navigate = useNavigate();
  
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<(Game | Article)[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
        if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
            setShowSuggestions(false);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setSearchQuery(val);
      if (val.length > 0) {
          const lowerVal = val.toLowerCase();
          const matchedGames = games.filter(g => 
            g.title.toLowerCase().includes(lowerVal) || 
            g.arabicTitle?.includes(val)
          ).slice(0, 5);

          const matchedArticles = articles.filter(a => 
             a.title.includes(val) || a.tags?.some(t => t.includes(val))
          ).slice(0, 2);

          setSuggestions([...matchedGames, ...matchedArticles]);
          setShowSuggestions(true);
      } else {
          setSuggestions([]);
          setShowSuggestions(false);
          onSearch(''); 
      }
  };

  const executeSearch = (e?: React.FormEvent) => {
      e?.preventDefault();
      if (!searchQuery.trim()) return;
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
      setShowSuggestions(false);
  };

  const getSuggestionLink = (item: Game | Article) => {
      if ('minReqs' in item) {
          return `/game/${item.id}`;
      } else {
          return `/articles?id=${item.id}`;
      }
  };

  // Menu Configuration
  const menuItems = [
    { label: 'الرئيسية', link: '/', icon: Gamepad2 },
    { label: 'ألعاب PC', link: '/?category=PC', icon: Monitor },
    { 
        label: 'PlayStation', 
        icon: Disc,
        type: 'tabbed',
        tabs: [
            { label: 'PS5', link: '/?category=PS5' },
            { label: 'PS4', link: '/?category=PS4' },
            { label: 'PS3', link: '/?category=PS3' },
            { label: 'PS2', link: '/?category=PS2' },
            { label: 'PS1', link: '/?category=PS1' },
        ]
    },
    { 
        label: 'أندرويد', 
        icon: Smartphone,
        type: 'tabbed',
        tabs: [
            { label: 'APK', link: '/?category=APK' },
            { label: 'PPSSPP', link: '/?category=PPSSPP' },
            { label: 'MODs', link: '/?category=APK' },
        ]
    },
    { label: 'ألعاب HTML5', link: '/?category=HTML5', icon: Zap },
    { label: 'المقالات', link: '/articles', icon: Newspaper },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'shadow-xl bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-xl' : 'bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md'}`}>
        
        {/* Top Bar */}
        <div className="relative z-20">
            <div className="max-w-[1920px] mx-auto px-4 lg:px-6 h-[70px] md:h-[80px] flex items-center justify-between gap-4">
                
                {/* Logo Section */}
                <div className="flex items-center gap-4 shrink-0">
                    <button 
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="lg:hidden p-2.5 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl active:scale-95 transition-transform"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                    
                    <Link to="/" className="flex items-center gap-3 group select-none">
                        <div className="relative">
                            <div className="absolute inset-0 bg-brand-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            <div className="relative bg-gradient-to-br from-brand-600 to-brand-800 text-white p-2.5 rounded-xl shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform duration-300 ring-2 ring-white/10">
                                <Gamepad2 className="h-6 w-6 md:h-7 md:w-7" />
                            </div>
                        </div>
                        <div className="flex flex-col justify-center">
                            <span className="text-2xl md:text-3xl font-black tracking-tighter text-gray-900 dark:text-white leading-none font-brand">
                                Pick<span className="text-brand-600 dark:text-brand-500">And</span>Play
                            </span>
                            <span className="text-[11px] font-bold text-gray-400 dark:text-gray-400 mt-0.5 tracking-[0.2em] uppercase">
                                اختر والعب
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Search - Desktop */}
                <div className="hidden lg:flex flex-1 max-w-2xl mx-auto px-8 relative" ref={searchRef}>
                    <form onSubmit={executeSearch} className="w-full relative group">
                        <div className="relative">
                            <input 
                                type="text" 
                                placeholder="ابحث عن لعبتك المفضلة..." 
                                className="w-full h-12 pr-12 pl-4 bg-gray-100/50 dark:bg-[#1e293b]/50 border-2 border-transparent focus:border-brand-500 focus:bg-white dark:focus:bg-[#0b1120] rounded-2xl text-gray-900 dark:text-white outline-none transition-all font-bold text-sm shadow-inner placeholder:text-gray-400"
                                value={searchQuery}
                                onChange={handleSearchChange}
                                onFocus={() => searchQuery.length > 0 && setShowSuggestions(true)}
                            />
                            {searchQuery && (
                                <button 
                                    type="button" 
                                    onClick={() => { setSearchQuery(''); setShowSuggestions(false); onSearch(''); }}
                                    className="absolute top-1 left-12 h-10 w-10 flex items-center justify-center text-gray-400 hover:text-red-500"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                            <div className="absolute top-1 right-1 h-10 w-10 flex items-center justify-center pointer-events-none text-gray-400">
                                <Search className="w-5 h-5" />
                            </div>
                        </div>
                        <button type="submit" className="hidden"></button>
                    </form>

                    {showSuggestions && suggestions.length > 0 && (
                       <div className="absolute top-full left-8 right-8 mt-2 bg-white dark:bg-[#1e293b] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden z-30 animate-fade-in ring-1 ring-black/5">
                           <div className="p-3 bg-gray-50 dark:bg-black/20 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4 flex justify-between">
                               <span>نتائج البحث</span>
                               <span className="text-brand-500">{suggestions.length} نتيجة</span>
                           </div>
                           {suggestions.map((item) => {
                               const isGame = 'minReqs' in item;
                               return (
                                   <Link 
                                       key={item.id}
                                       to={getSuggestionLink(item)}
                                       className="flex items-center gap-4 p-3 hover:bg-brand-50 dark:hover:bg-brand-900/10 border-b border-gray-50 dark:border-white/5 last:border-0 transition-colors group"
                                       onClick={() => setShowSuggestions(false)}
                                   >
                                       <img src={item.image} alt="" className="w-14 h-16 rounded-lg object-cover shadow-sm bg-gray-200 dark:bg-gray-800 group-hover:scale-105 transition-transform border border-gray-100 dark:border-white/5" />
                                       
                                       <div className="flex-1 min-w-0">
                                           <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate group-hover:text-brand-600 transition-colors">{item.title}</h4>
                                           <div className="flex items-center gap-2 mt-1.5">
                                                <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${isGame ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/20' : 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-500/20'}`}>
                                                    {isGame ? item.category : 'مقال'}
                                                </span>
                                                {isGame && (
                                                    <span className="flex items-center gap-0.5 text-[10px] font-bold text-yellow-500">
                                                        <Star size={10} fill="currentColor"/> {(item as Game).rating}
                                                    </span>
                                                )}
                                           </div>
                                       </div>
                                       <ArrowLeft className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                                   </Link>
                               );
                           })}
                       </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 md:gap-3">
                    <Link 
                      to="/compare"
                      className="hidden sm:flex items-center justify-center w-11 h-11 rounded-xl bg-gray-50 dark:bg-[#1e293b] hover:bg-brand-600 border border-gray-200 dark:border-white/5 text-gray-500 dark:text-gray-400 hover:text-white transition-all relative group shadow-sm hover:shadow-brand-500/30"
                      title="المقارنة"
                   >
                      <Scale className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      {selectedGames.length > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full animate-bounce shadow-sm">
                            {selectedGames.length}
                        </span>
                      )}
                   </Link>

                    <button 
                      onClick={() => setIsSettingsOpen(true)}
                      className="w-11 h-11 flex items-center justify-center rounded-xl bg-gray-50 dark:bg-[#1e293b] hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-200 dark:border-white/5 text-gray-500 dark:text-gray-400 transition-all hover:rotate-45"
                      title="الإعدادات"
                    >
                      <Settings className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>

        {/* Desktop Menu - Enhanced with Tabs */}
        <div className="hidden lg:block border-b border-gray-200 dark:border-white/5 bg-gray-50/50 dark:bg-[#0b1120]/50 backdrop-blur-sm">
            <div className="max-w-[1920px] mx-auto px-4 lg:px-6">
                <div className="flex items-center gap-1">
                    {menuItems.map((item, index) => (
                        item.type === 'tabbed' && item.tabs ? (
                            <div key={index} className="relative group h-11 flex items-center">
                                <button className="flex items-center gap-2 px-4 py-1.5 text-sm font-bold text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg transition-all group-hover:bg-white dark:group-hover:bg-white/5">
                                    {item.icon && <item.icon className="w-4 h-4 opacity-70" />}
                                    {item.label}
                                    <ChevronDown className="w-3 h-3 opacity-50 group-hover:rotate-180 transition-transform" />
                                </button>
                                
                                {/* Horizontal Tabbed Dropdown */}
                                <div className="absolute top-full right-0 bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-white/10 rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 z-50 p-2 min-w-[300px]">
                                    <div className="flex flex-wrap gap-1">
                                        {item.tabs.map((tab, idx) => (
                                            <Link 
                                                key={idx} 
                                                to={tab.link}
                                                className="flex-1 min-w-[80px] text-center px-3 py-2 text-sm font-bold text-gray-600 dark:text-gray-300 hover:text-white hover:bg-brand-600 rounded-xl transition-all border border-gray-100 dark:border-white/5"
                                            >
                                                {tab.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <Link 
                                key={index} 
                                to={item.link}
                                className="flex items-center gap-2 px-4 py-1.5 text-sm font-bold text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg transition-all h-9 my-auto hover:bg-white dark:hover:bg-white/5"
                            >
                                {item.icon && <item.icon className="w-4 h-4 opacity-70" />}
                                {item.label}
                            </Link>
                        )
                    ))}
                </div>
            </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${isMobileMenuOpen ? 'visible' : 'invisible'}`}>
        <div 
            className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`} 
            onClick={() => setIsMobileMenuOpen(false)}
        ></div>
        
        <div className={`absolute top-0 right-0 bottom-0 w-[85%] max-w-[320px] bg-white dark:bg-[#0f172a] shadow-2xl transform transition-transform duration-300 flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
             <div className="p-6 border-b border-gray-100 dark:border-white/5 flex justify-between items-center bg-gray-50 dark:bg-[#0b1120]">
                <div className="flex items-center gap-2.5">
                    <div className="bg-brand-600 p-1.5 rounded-lg text-white">
                        <Gamepad2 className="w-5 h-5" />
                    </div>
                    <span className="font-brand font-black text-xl text-gray-900 dark:text-white tracking-tight">PickAndPlay</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-white dark:bg-white/10 text-gray-500 dark:text-white rounded-full hover:bg-red-50 hover:text-red-500 transition-colors shadow-sm">
                    <X className="w-5 h-5" />
                </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <div className="space-y-2">
                    {menuItems.map((item, index) => (
                        item.type === 'tabbed' && item.tabs ? (
                            <div key={index} className="space-y-1 py-2 border-b border-gray-50 dark:border-white/5">
                                <div className="px-3 py-2 text-xs font-black text-brand-600 dark:text-brand-400 uppercase tracking-wider flex items-center gap-2 opacity-80">
                                    {item.icon && <item.icon className="w-3.5 h-3.5" />}
                                    {item.label}
                                </div>
                                <div className="grid grid-cols-2 gap-2 px-2">
                                    {item.tabs.map((tab, idx) => (
                                        <Link key={idx} to={tab.link} onClick={() => setIsMobileMenuOpen(false)} className="text-center px-3 py-2 rounded-xl text-gray-600 dark:text-gray-300 font-bold bg-gray-50 dark:bg-white/5 hover:bg-brand-600 hover:text-white text-xs transition-colors border border-gray-100 dark:border-white/5">
                                            {tab.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <Link key={index} to={item.link} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-gray-700 dark:text-gray-200 font-bold hover:bg-brand-50 dark:hover:bg-white/5 text-sm transition-all hover:translate-x-[-4px]">
                                {item.icon && <item.icon className="w-5 h-5 opacity-70 text-brand-500" />}
                                {item.label}
                            </Link>
                        )
                    ))}
                </div>
            </div>
            
            <div className="p-4 border-t border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-[#0b1120]">
                <div className="flex justify-center gap-4">
                     <Link to="/compare" className="flex-1 flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white dark:hover:bg-white/5 transition-colors">
                        <Scale className="w-5 h-5 text-gray-500" />
                        <span className="text-[10px] font-bold text-gray-500">المقارنة</span>
                     </Link>
                     <button onClick={() => { setIsSettingsOpen(true); setIsMobileMenuOpen(false); }} className="flex-1 flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white dark:hover:bg-white/5 transition-colors">
                        <Settings className="w-5 h-5 text-gray-500" />
                        <span className="text-[10px] font-bold text-gray-500">الإعدادات</span>
                     </button>
                </div>
            </div>
        </div>
      </div>
      
      {/* Spacer to prevent content overlap */}
      <div className={`transition-all duration-300 ${isScrolled ? 'h-[70px]' : 'h-[70px] md:h-[125px]'}`}></div>
    </>
  );
};

export default Navbar;
