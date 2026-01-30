
import React from 'react';
import { Gamepad2, Github, Twitter, Youtube, Facebook, Mail, ArrowRight, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#020617] border-t border-gray-200 dark:border-white/5 pt-12 md:pt-20 pb-28 md:pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-6 md:space-y-8">
            <a href="#/" className="flex items-center gap-3 group w-fit">
               <div className="bg-gradient-to-br from-brand-600 to-brand-800 p-2.5 rounded-xl text-white shadow-xl shadow-brand-500/20 group-hover:scale-105 transition-transform">
                  <Gamepad2 className="h-6 w-6 md:h-7 md:w-7" />
               </div>
               <div className="flex flex-col">
                    <span className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white tracking-tighter font-brand leading-none">PickAndPlay</span>
                    <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mt-1">اختر والعب</span>
               </div>
            </a>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-loose font-medium max-w-xs">
              منصتك الأولى لتحميل ألعاب 2026. مكتبة متجددة يومياً بأحدث الإصدارات والتحديثات لجميع المنصات، بتصميم عصري وأداء فائق.
            </p>
            <div className="flex gap-3">
                {[Facebook, Twitter, Youtube].map((Icon, i) => (
                    <a key={i} href="#" className="p-3 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-500 hover:bg-brand-600 hover:text-white transition-all hover:-translate-y-1 hover:shadow-lg border border-gray-100 dark:border-white/5">
                        <Icon size={18} />
                    </a>
                ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-bold mb-6 text-lg border-b-2 border-brand-500 w-fit pb-1">استكشف</h4>
            <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400 font-medium">
              <li><a href="#/?category=PC" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors flex items-center gap-2 hover:gap-3"><span className="w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full"></span> ألعاب الكمبيوتر</a></li>
              <li><a href="#/?category=PS5" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors flex items-center gap-2 hover:gap-3"><span className="w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full"></span> ألعاب PlayStation 5</a></li>
              <li><a href="#/?category=APK" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors flex items-center gap-2 hover:gap-3"><span className="w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full"></span> ألعاب الأندرويد</a></li>
              <li><a href="#/articles" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors flex items-center gap-2 hover:gap-3"><span className="w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full"></span> المقالات والأخبار</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-bold mb-6 text-lg border-b-2 border-brand-500 w-fit pb-1">الدعم والمساعدة</h4>
            <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400 font-medium">
              <li><a href="#/about" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors flex items-center gap-2 hover:gap-3"><span className="w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full"></span> من نحن</a></li>
              <li><a href="#/dmca" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors flex items-center gap-2 hover:gap-3"><span className="w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full"></span> حقوق الملكية (DMCA)</a></li>
              <li><a href="#/sitemap" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors flex items-center gap-2 hover:gap-3"><span className="w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full"></span> خريطة الموقع (Sitemap)</a></li>
              <li><a href="#/terms" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors flex items-center gap-2 hover:gap-3"><span className="w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full"></span> شروط الاستخدام</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
             <h4 className="text-gray-900 dark:text-white font-bold mb-6 text-lg border-b-2 border-brand-500 w-fit pb-1">نشرة 2026</h4>
             <p className="text-xs text-gray-500 dark:text-gray-400 mb-5 font-medium leading-relaxed">اشترك ليصلك جديد الألعاب والعروض الحصرية مباشرة إلى بريدك.</p>
             <div className="relative group">
                 <input 
                    type="email" 
                    placeholder="البريد الإلكتروني" 
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl py-4 px-5 text-sm outline-none focus:border-brand-500 transition-colors text-gray-900 dark:text-white"
                 />
                 <button className="absolute left-2 top-2 bottom-2 bg-brand-600 hover:bg-brand-500 text-white px-3 rounded-xl transition-all shadow-lg shadow-brand-500/20 group-hover:scale-105">
                     <ArrowRight size={18} className="rotate-180" />
                 </button>
             </div>
          </div>

        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500 dark:text-gray-500 font-bold text-center md:text-right font-brand">
                &copy; 2026 PickAndPlay. All rights reserved.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium bg-gray-100 dark:bg-white/5 px-4 py-2 rounded-full border border-gray-200 dark:border-white/5">
                صنع بـ <Heart size={12} className="text-red-500 fill-red-500 animate-pulse" /> للاعبين العرب
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
