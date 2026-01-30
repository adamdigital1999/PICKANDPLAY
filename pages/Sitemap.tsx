
import React, { useEffect, useMemo } from 'react';
import { games, articles } from '../constants';
import { Map, Gamepad2, Newspaper, Shield, Home } from 'lucide-react';
import { Game } from '../types';

const Sitemap: React.FC = () => {
  useEffect(() => {
    document.title = "خريطة الموقع - PickAndPlay Sitemap";
    window.scrollTo(0, 0);
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(games.map(g => g.category));
    return Array.from(cats);
  }, []);

  const gamesByCategory = useMemo(() => {
    const grouped: Record<string, Game[]> = {};
    categories.forEach(cat => {
        grouped[cat] = games.filter(g => g.category === cat);
    });
    return grouped;
  }, [categories]);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-[#0b1120]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center p-4 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-2xl mb-6 shadow-sm">
                <Map size={32} />
            </div>
            <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4">خريطة الموقع</h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
                دليل شامل لجميع الروابط، الألعاب، والمقالات المتوفرة على PickAndPlay.
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            
            {/* Main Pages */}
            <div className="md:col-span-1 space-y-8">
                <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-2">
                        <Home className="w-5 h-5 text-brand-500" /> الصفحات الرئيسية
                    </h3>
                    <ul className="space-y-3">
                        <li><a href="#/" className="block text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 font-medium transition-colors">الرئيسية</a></li>
                        <li><a href="#/articles" className="block text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 font-medium transition-colors">المدونة والأخبار</a></li>
                        <li><a href="#/compare" className="block text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 font-medium transition-colors">مقارنة الألعاب</a></li>
                    </ul>
                </div>

                <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-2">
                        <Shield className="w-5 h-5 text-gray-500" /> المعلومات القانونية
                    </h3>
                    <ul className="space-y-3">
                        <li><a href="#/about" className="block text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 font-medium transition-colors">من نحن</a></li>
                        <li><a href="#/privacy" className="block text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 font-medium transition-colors">سياسة الخصوصية</a></li>
                        <li><a href="#/terms" className="block text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 font-medium transition-colors">شروط الاستخدام</a></li>
                        <li><a href="#/dmca" className="block text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 font-medium transition-colors">حقوق الملكية (DMCA)</a></li>
                    </ul>
                </div>
            </div>

            {/* Games List (Grouped) */}
            <div className="md:col-span-2 space-y-8">
                <div className="bg-white dark:bg-[#1e1e1e] p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-8 flex items-center gap-2">
                        <Gamepad2 className="w-6 h-6 text-brand-600" /> مكتبة الألعاب
                    </h3>
                    
                    <div className="grid sm:grid-cols-2 gap-8">
                        {categories.map(cat => (
                            <div key={cat}>
                                <h4 className="text-lg font-bold text-brand-600 dark:text-brand-400 mb-4 bg-brand-50 dark:bg-brand-900/10 px-3 py-1 rounded-lg w-fit">
                                    ألعاب {cat}
                                </h4>
                                <ul className="space-y-2">
                                    {gamesByCategory[cat].map(game => (
                                        <li key={game.id}>
                                            <a 
                                                href={`#/game/${game.id}`} 
                                                className="text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 text-sm font-medium transition-colors line-clamp-1 block hover:underline"
                                            >
                                                {game.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white dark:bg-[#1e1e1e] p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                        <Newspaper className="w-6 h-6 text-purple-600" /> أحدث المقالات
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-4">
                        {articles.map(article => (
                            <li key={article.id}>
                                <a 
                                    href={`#/articles?id=${article.id}`} 
                                    className="flex items-start gap-2 text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors group"
                                >
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-700 group-hover:bg-brand-500 transition-colors shrink-0"></span>
                                    <span className="text-sm font-medium leading-relaxed">{article.title}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Sitemap;
