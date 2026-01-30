
import React, { useState, useEffect } from 'react';
import { articles, games } from '../constants';
import { Calendar, User, ArrowLeft, Home as HomeIcon, ChevronLeft, Share2, Tag, Gamepad2, Download, Star, ExternalLink, MessageSquare, Send, Search, Clock, Bookmark } from 'lucide-react';
import { Article } from '../types';
import ShareModal from '../components/ShareModal';
import SEO from '../components/SEO';
import { Link, useLocation } from 'react-router-dom';
import { AdBannerDesktop, AdBannerMobile } from '../components/AdUnits'; // Import Ads

const Articles: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');
  const [currentArticle, setCurrentArticle] = useState<Article & { relatedGameId?: string, themeColor?: string } | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const location = useLocation();

  // Comments State
  const [comments, setComments] = useState<{ user: string; text: string; date: string }[]>([]);
  const [newComment, setNewComment] = useState('');
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get('id');

    if (id) {
        // @ts-ignore
        const found = articles.find(a => a.id === id);
        if (found) {
            // @ts-ignore
            setCurrentArticle(found);
            setViewMode('detail');
            window.scrollTo(0,0);
            
            const saved = localStorage.getItem(`comments_article_${id}`);
            if (saved) setComments(JSON.parse(saved));
            else setComments([]);
        }
    } else {
        setViewMode('list');
        setCurrentArticle(null);
    }
  }, [location.search]);

  const handleAddComment = (e: React.FormEvent) => {
      e.preventDefault();
      if (!newComment.trim() || !userName.trim() || !currentArticle) return;
      
      const commentObj = {
          user: userName,
          text: newComment,
          date: new Date().toLocaleDateString('ar-EG')
      };
      
      const updatedComments = [commentObj, ...comments];
      setComments(updatedComments);
      localStorage.setItem(`comments_article_${currentArticle.id}`, JSON.stringify(updatedComments));
      setNewComment('');
  };

  const filteredArticles = activeCategory === 'الكل' ? articles : articles.filter(a => a.category === activeCategory);

  // --- DETAIL VIEW ---
  if (viewMode === 'detail' && currentArticle) {
      const accentColor = currentArticle.themeColor || '#0d9488';
      const relatedGame = currentArticle.relatedGameId ? games.find(g => g.id === currentArticle.relatedGameId) : null;

      return (
        <div className="min-h-screen pb-24 bg-white dark:bg-[#020617] animate-fade-in font-sans selection:bg-brand-500/30 pt-24">
           <SEO 
                title={`${currentArticle.title} - PickAndPlay Magazine`}
                description={currentArticle.excerpt}
                image={currentArticle.image}
                type="article"
                author={currentArticle.author}
                publishedTime={currentArticle.date}
                url={`https://www.pickandplay.xyz/articles?id=${currentArticle.id}`}
           />
           
           <ShareModal isOpen={isShareModalOpen} onClose={() => setIsShareModalOpen(false)} item={currentArticle} type="article" />

           {/* Hero Section */}
            <div className="relative w-full h-[50vh] min-h-[400px] mb-12 group overflow-hidden">
                <img src={currentArticle.image} alt={currentArticle.title} className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-[2s]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-7xl mx-auto">
                     <span className="inline-block px-4 py-1.5 rounded-full text-white text-xs font-black uppercase tracking-widest mb-6 border border-white/20" style={{ backgroundColor: accentColor }}>
                        {currentArticle.category}
                    </span>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 max-w-4xl drop-shadow-2xl">
                        {currentArticle.title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-6 text-gray-300 text-sm font-bold">
                        <div className="flex items-center gap-2">
                             <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><User size={14}/></div>
                             {currentArticle.author}
                        </div>
                        <div className="flex items-center gap-2">
                             <Calendar size={16} /> {currentArticle.date}
                        </div>
                        <div className="flex items-center gap-2">
                             <Clock size={16} /> 5 دقائق قراءة
                        </div>
                    </div>
                </div>
            </div>

           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                   
                   {/* Main Content */}
                   <main className="lg:col-span-8">
                        {/* Breadcrumbs */}
                        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 border-b border-gray-100 dark:border-white/5 pb-4">
                            <Link to="/" className="hover:text-brand-600"><HomeIcon size={16}/></Link>
                            <ChevronLeft size={16} className="rtl:rotate-180 opacity-50"/>
                            <Link to="/articles" className="hover:text-brand-600">المجلة</Link>
                            <ChevronLeft size={16} className="rtl:rotate-180 opacity-50"/>
                            <span className="truncate">{currentArticle.title}</span>
                        </nav>
                        
                        {/* Top Ad */}
                        <AdBannerDesktop />
                        <AdBannerMobile />

                        {/* Article Body */}
                        <article 
                            className="prose dark:prose-invert prose-lg max-w-none 
                                prose-headings:font-black prose-headings:tracking-tight
                                prose-p:leading-8 prose-p:text-gray-700 dark:prose-p:text-gray-300
                                prose-a:text-brand-600 dark:prose-a:text-brand-400 prose-a:no-underline hover:prose-a:underline
                                prose-img:rounded-2xl prose-img:shadow-xl
                                prose-blockquote:border-r-4 prose-blockquote:border-brand-500 prose-blockquote:bg-gray-50 dark:prose-blockquote:bg-white/5 prose-blockquote:py-4 prose-blockquote:pr-6"
                            dangerouslySetInnerHTML={{ __html: currentArticle.content || `<p>${currentArticle.excerpt}</p>` }} 
                        />
                        
                        {/* Tags */}
                        <div className="mt-12 pt-8 border-t border-gray-100 dark:border-white/5">
                            <h4 className="font-black text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                <Tag size={18} /> الكلمات المفتاحية
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {currentArticle.tags?.map(tag => (
                                    <span key={tag} className="px-4 py-2 bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 rounded-lg text-sm font-bold hover:bg-brand-600 hover:text-white transition-colors cursor-default">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Share & Comments Area */}
                        <div className="mt-16 bg-gray-50 dark:bg-[#111827] rounded-3xl p-8 border border-gray-100 dark:border-white/5">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl font-black text-gray-900 dark:text-white">التعليقات ({comments.length})</h3>
                                <button 
                                    onClick={() => setIsShareModalOpen(true)}
                                    className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-white/5 rounded-xl font-bold shadow-sm hover:shadow-md transition-all text-gray-700 dark:text-gray-200"
                                >
                                    <Share2 size={18} /> مشاركة
                                </button>
                            </div>

                            <form onSubmit={handleAddComment} className="mb-8">
                                <div className="space-y-4">
                                    <input 
                                        type="text" 
                                        placeholder="الاسم المستعار" 
                                        className="w-full p-4 rounded-xl bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-white/10 outline-none focus:border-brand-500"
                                        value={userName}
                                        onChange={(e) => setUserName(e.target.value)}
                                        required
                                    />
                                    <textarea 
                                        placeholder="ما رأيك في هذا المقال؟" 
                                        className="w-full p-4 rounded-xl bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-white/10 outline-none focus:border-brand-500 h-32 resize-none"
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        required
                                    />
                                    <button type="submit" className="px-8 py-3 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-colors">
                                        إرسال
                                    </button>
                                </div>
                            </form>

                            <div className="space-y-6">
                                {comments.map((comment, idx) => (
                                    <div key={idx} className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center font-black text-gray-500 shrink-0">
                                            {comment.user.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="font-bold text-gray-900 dark:text-white">{comment.user}</h4>
                                                <span className="text-xs text-gray-400">{comment.date}</span>
                                            </div>
                                            <p className="text-gray-600 dark:text-gray-300">{comment.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                   </main>

                   {/* Sticky Sidebar */}
                   <aside className="lg:col-span-4 space-y-8">
                       {relatedGame && (
                           <div className="sticky top-24 space-y-8">
                                <div className="bg-white dark:bg-[#111827] rounded-3xl p-6 border border-gray-100 dark:border-white/5 shadow-xl shadow-gray-200/50 dark:shadow-none">
                                    <h3 className="font-black text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                        <Gamepad2 size={20} className="text-brand-500" /> اللعبة المذكورة
                                    </h3>
                                    <div className="aspect-video rounded-xl overflow-hidden mb-4 relative group cursor-pointer">
                                        <img src={relatedGame.image} alt={relatedGame.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                        <Link to={`/game/${relatedGame.id}`} className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ExternalLink className="text-white" />
                                        </Link>
                                    </div>
                                    <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-1">{relatedGame.title}</h4>
                                    <div className="flex items-center justify-between mb-6">
                                        <span className="text-xs font-bold text-gray-500 bg-gray-100 dark:bg-white/10 px-2 py-1 rounded">{relatedGame.category}</span>
                                        <div className="flex text-yellow-500 text-xs gap-0.5">
                                            {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                                        </div>
                                    </div>
                                    <Link 
                                        to={`/game/${relatedGame.id}`}
                                        className="block w-full py-3 bg-brand-600 hover:bg-brand-500 text-white text-center rounded-xl font-black transition-colors"
                                    >
                                        تحميل اللعبة
                                    </Link>
                                </div>

                                {/* Newsletter Widget */}
                                <div className="bg-gradient-to-br from-gray-900 to-black text-white rounded-3xl p-8 relative overflow-hidden">
                                    <div className="relative z-10">
                                        <h3 className="font-black text-xl mb-2">النشرة البريدية</h3>
                                        <p className="text-gray-400 text-sm mb-6">احصل على أفضل المقالات والألعاب أسبوعياً.</p>
                                        <input type="email" placeholder="البريد الإلكتروني" className="w-full bg-white/10 border border-white/10 rounded-xl p-3 text-sm mb-3 text-white placeholder:text-gray-500 outline-none focus:border-brand-500" />
                                        <button className="w-full py-3 bg-white text-black font-black rounded-xl hover:bg-gray-100 transition-colors">اشترك الآن</button>
                                    </div>
                                </div>
                           </div>
                       )}
                   </aside>
               </div>
           </div>
        </div>
      );
  }

  // --- LIST VIEW ---
  return (
    <div className="min-h-screen pb-24 pt-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-[#020617] animate-fade-in font-sans">
       <SEO 
            title="المجلة - أخبار ومقالات الألعاب | PickAndPlay" 
            description="مقالات حصرية، مراجعات ألعاب، وأخبار التقنية." 
            url="https://www.pickandplay.xyz/articles" 
       />
       
       <div className="max-w-7xl mx-auto">
           {/* Header */}
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-gray-200 dark:border-white/5">
                <div>
                    <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-4 tracking-tighter">
                        مجلة <span className="text-brand-600">الألعاب</span>
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-lg font-medium max-w-2xl">
                        كل ما يخص عالم الجيمينج، من مراجعات عميقة إلى أخبار حصرية وتغطيات خاصة.
                    </p>
                </div>
                
                <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                    {['الكل', 'أخبار', 'مراجعات', 'شروحات', 'إصدارات جديدة'].map(cat => (
                        <button 
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                                activeCategory === cat 
                                ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-lg' 
                                : 'bg-white dark:bg-[#111827] text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
           </div>
           
           {/* Top Ad */}
           <AdBannerDesktop />
           <AdBannerMobile />

           {/* Empty State */}
           {articles.length === 0 ? (
               <div className="py-24 text-center">
                   <div className="w-24 h-24 bg-gray-200 dark:bg-[#111827] rounded-full flex items-center justify-center mx-auto mb-6">
                       <Search size={40} className="text-gray-400" />
                   </div>
                   <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">لا توجد مقالات</h2>
                   <p className="text-gray-500">جاري العمل على محتوى جديد ومميز.</p>
               </div>
           ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                   {filteredArticles.map((article) => {
                       // @ts-ignore
                       const accent = article.themeColor || '#0d9488';
                       return (
                           <Link 
                               key={article.id} 
                               to={`/articles?id=${article.id}`}
                               className="group flex flex-col bg-white dark:bg-[#111827] rounded-[2rem] overflow-hidden hover:shadow-2xl dark:hover:shadow-black/50 transition-all duration-300 hover:-translate-y-1"
                           >
                               <div className="aspect-[16/10] overflow-hidden relative">
                                   <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                   <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                                   <span className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider" style={{ color: accent }}>
                                       {article.category}
                                   </span>
                               </div>
                               <div className="p-8 flex flex-col flex-1">
                                   <div className="flex items-center gap-3 text-xs font-bold text-gray-400 mb-4">
                                       <span className="flex items-center gap-1"><Calendar size={12}/> {article.date}</span>
                                       <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                       <span>{article.author}</span>
                                   </div>
                                   <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 leading-tight group-hover:text-brand-600 transition-colors">
                                       {article.title}
                                   </h3>
                                   <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed line-clamp-3 mb-6 flex-1">
                                       {article.excerpt}
                                   </p>
                                   <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-white/5">
                                       <span className="text-sm font-black flex items-center gap-2 group-hover:gap-3 transition-all" style={{ color: accent }}>
                                           قراءة المزيد <ArrowLeft size={16} />
                                       </span>
                                       <div className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-400">
                                           <Bookmark size={18} />
                                       </div>
                                   </div>
                               </div>
                           </Link>
                       );
                   })}
               </div>
           )}
       </div>
    </div>
  );
};

export default Articles;
