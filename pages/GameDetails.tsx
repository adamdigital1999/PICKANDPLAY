
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Download, Share2, Monitor, Cpu, HardDrive, Calendar, 
  Info, FileText, Home, ChevronLeft, Zap, Gamepad2, RefreshCw, Star, CheckCircle2, AlertOctagon, ShieldCheck, Server, AlertCircle, Image as ImageIcon, X, Loader2, MessageSquare, Send, ChevronRight, ThumbsUp, ThumbsDown, HelpCircle, Trophy, Flame
} from 'lucide-react';
import { games } from '../constants';
import ShareModal from '../components/ShareModal';
import SEO from '../components/SEO';
import { RichArticleData } from '../types';
import { Link, useParams } from 'react-router-dom';
import { AdBannerDesktop, AdBannerMobile, SmartLinkWidget } from '../components/AdUnits'; // Import Ads

const GameDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const game = useMemo(() => games.find(g => g.id === id), [id]);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [pendingDownload, setPendingDownload] = useState<string | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Use richData if available, otherwise fallback to standard data to build a pseudo-rich structure
  const richData: RichArticleData | undefined = game?.richData;

  useEffect(() => {
    window.scrollTo(0,0);
  }, [id]);

  const handleDownloadClick = (e: React.MouseEvent, url: string) => {
    e.preventDefault();
    setPendingDownload(url);
  };

  const confirmDownload = () => {
    setIsRedirecting(true);
    setTimeout(() => {
        if (pendingDownload) {
            window.open(pendingDownload, '_blank');
            setPendingDownload(null);
            setIsRedirecting(false);
        }
    }, 1500); 
  };

  const nextImage = () => {
      if (game?.screenshots) {
          setActiveImageIndex((prev) => (prev + 1) % game.screenshots.length);
      }
  };

  const prevImage = () => {
      if (game?.screenshots) {
          setActiveImageIndex((prev) => (prev - 1 + game.screenshots.length) % game.screenshots.length);
      }
  };

  if (!game) return null;

  // Icons Mapping for Features
  const getIcon = (iconName?: string) => {
      switch (iconName) {
          case 'performance_bolt': return Zap;
          case 'graphics_high': return Monitor;
          case 'car_garage': return Gamepad2;
          default: return Star;
      }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#020617] pt-20 pb-12 font-sans animate-fade-in selection:bg-brand-500/30">
      <SEO 
        title={richData?.title || `تحميل ${game.title} كاملة مجاناً`}
        description={richData?.intro.substring(0, 160) || game.description.substring(0, 160)}
        image={game.image}
        type="game"
        url={`https://www.pickandplay.xyz/game/${game.id}`}
        schema={game.schemaJSON ? JSON.parse(game.schemaJSON) : undefined}
      />

      <ShareModal isOpen={isShareModalOpen} onClose={() => setIsShareModalOpen(false)} item={game} type="game" />
      
      {/* DOWNLOAD CONFIRMATION MODAL */}
      {pendingDownload && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
            <div className="bg-white dark:bg-[#1e293b] p-8 rounded-3xl shadow-2xl max-w-sm w-full border border-gray-100 dark:border-white/10 text-center relative overflow-hidden animate-slide-up">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-600 to-brand-400"></div>
                <button onClick={() => setPendingDownload(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"><X size={20} /></button>
                <div className="w-20 h-20 bg-brand-50 dark:bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-600 dark:text-brand-400 ring-8 ring-brand-50/50 dark:ring-brand-500/5 shadow-inner">
                    {isRedirecting ? <Loader2 size={40} className="animate-spin" /> : <Download size={40} />}
                </div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">{isRedirecting ? 'جاري التوجيه...' : 'تأكيد التحميل'}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm font-medium leading-relaxed">
                    {isRedirecting ? 'يرجى الانتظار، يتم تحضير الرابط المباشر لك.' : 'أنت على وشك الانتقال لصفحة التحميل الخارجية. هل أنت متأكد من المتابعة؟'}
                </p>
                {!isRedirecting && (
                    <div className="flex flex-col gap-3">
                        <button onClick={confirmDownload} className="w-full py-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-black shadow-lg shadow-brand-500/30 transition-all hover:scale-[1.02]">متابعة التحميل</button>
                        <button onClick={() => setPendingDownload(null)} className="w-full py-4 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 font-bold hover:bg-gray-200 dark:hover:bg-white/10 transition-colors">إلغاء</button>
                    </div>
                )}
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-center gap-2 text-xs text-green-600 dark:text-green-400 font-bold"><ShieldCheck size={14} /> رابط آمن ومفحوص</div>
            </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative w-full h-[400px] md:h-[500px] -mt-20 mb-8 md:mb-16">
          <div className="absolute inset-0">
              <img src={game.image} alt="Background" className="w-full h-full object-cover blur-sm opacity-30 dark:opacity-20" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc]/80 via-[#f8fafc]/90 to-[#f8fafc] dark:from-[#020617]/80 dark:via-[#020617]/90 dark:to-[#020617]"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
              <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-8 md:gap-12 mt-20">
                   {/* Game Cover */}
                   <div className="relative shrink-0 group">
                       <div className="w-[180px] md:w-[260px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-brand-500/20 border-4 border-white dark:border-white/10 transform group-hover:scale-105 transition-transform duration-500">
                           <img src={game.image} alt={game.title} className="w-full h-full object-cover" />
                       </div>
                       <div className="absolute -bottom-4 -right-4 bg-brand-600 text-white w-14 h-14 rounded-xl flex flex-col items-center justify-center font-black shadow-lg border-4 border-white dark:border-[#020617]">
                           <span className="text-sm leading-none">{game.rating}</span>
                           <span className="text-[9px] opacity-80">RATING</span>
                       </div>
                   </div>

                   {/* Title & Stats */}
                   <div className="text-center md:text-right flex-1">
                       <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-4">
                           <span className="bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider">{game.category}</span>
                           <span className="bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">{game.developer}</span>
                       </div>
                       <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white mb-4 leading-tight">
                           {richData?.title || game.arabicTitle || game.title}
                       </h1>
                       <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm font-bold text-gray-500 dark:text-gray-400">
                           <span className="flex items-center gap-2"><HardDrive size={18} className="text-brand-500"/> {game.size}</span>
                           <span className="flex items-center gap-2"><Calendar size={18} className="text-brand-500"/> {game.lastUpdate || game.releaseDate}</span>
                           <span className="flex items-center gap-2"><Download size={18} className="text-brand-500"/> {game.downloads.toLocaleString()} تحميل</span>
                       </div>
                       <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
                           <button onClick={() => {
                               const el = document.getElementById('download-cta');
                               if (el) el.scrollIntoView({ behavior: 'smooth' });
                           }} className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-3.5 rounded-xl font-black shadow-lg shadow-brand-500/30 transition-all hover:-translate-y-1 flex items-center gap-2">
                               <Download size={20} /> تحميل اللعبة
                           </button>
                           <button onClick={() => setIsShareModalOpen(true)} className="bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 text-gray-900 dark:text-white px-6 py-3.5 rounded-xl font-bold border border-gray-200 dark:border-white/10 transition-all flex items-center gap-2">
                               <Share2 size={20} /> مشاركة
                           </button>
                       </div>
                   </div>
              </div>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Main Content (Rich Article) */}
            <main className="lg:col-span-8 space-y-12">
                
                {/* Intro Section */}
                <section className="prose dark:prose-invert max-w-none">
                    <p className="lead text-xl md:text-2xl leading-relaxed font-bold text-gray-700 dark:text-gray-200">
                        {richData?.intro || game.description.replace(/<[^>]*>?/gm, '')}
                    </p>
                </section>
                
                {/* Top Banner */}
                <AdBannerDesktop />
                <AdBannerMobile />

                {/* Screenshot Gallery */}
                {game.screenshots && game.screenshots.length > 0 && (
                    <section className="bg-black rounded-3xl overflow-hidden relative group shadow-2xl aspect-video">
                        <img src={game.screenshots[activeImageIndex]} alt={`Screenshot ${activeImageIndex + 1}`} className="w-full h-full object-contain" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                        
                        {/* Navigation */}
                        <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-all opacity-0 group-hover:opacity-100"><ChevronLeft size={24} /></button>
                        <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-all opacity-0 group-hover:opacity-100"><ChevronRight size={24} /></button>
                        
                        {/* Dots */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                            {game.screenshots.map((_, idx) => (
                                <button 
                                    key={idx} 
                                    onClick={() => setActiveImageIndex(idx)}
                                    className={`w-2 h-2 rounded-full transition-all ${idx === activeImageIndex ? 'bg-brand-500 w-6' : 'bg-white/50'}`} 
                                />
                            ))}
                        </div>
                    </section>
                )}

                {/* Features 2026 Grid */}
                {richData?.features_2026 && (
                    <section>
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <Zap className="text-yellow-500" /> مميزات نسخة 2026
                        </h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {richData.features_2026.map((feat, idx) => {
                                const Icon = getIcon(feat.icon);
                                return (
                                    <div key={idx} className="bg-white dark:bg-[#1e1e1e] p-6 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:-translate-y-1 transition-transform">
                                        <div className="w-12 h-12 bg-brand-50 dark:bg-brand-900/20 rounded-xl flex items-center justify-center text-brand-600 dark:text-brand-400 mb-4">
                                            <Icon size={24} />
                                        </div>
                                        <h3 className="font-black text-lg text-gray-900 dark:text-white mb-2">{feat.title}</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-medium">{feat.desc}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* Dynamic Sections */}
                {richData?.sections.map((sec, idx) => (
                    <section key={idx} className="bg-white dark:bg-[#1e1e1e] p-8 rounded-[2rem] border border-gray-100 dark:border-white/5 shadow-sm">
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-4 border-l-4 border-brand-500 pl-4">{sec.heading}</h2>
                        <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 font-medium leading-loose">
                            <p>{sec.content}</p>
                        </div>
                    </section>
                ))}

                {/* Pros & Cons */}
                {richData?.pros && richData?.cons && (
                    <section className="grid md:grid-cols-2 gap-8">
                        <div className="bg-green-50 dark:bg-green-900/10 p-8 rounded-[2rem] border border-green-100 dark:border-green-500/10">
                            <h3 className="text-xl font-black text-green-700 dark:text-green-400 mb-6 flex items-center gap-2">
                                <ThumbsUp className="w-6 h-6" /> المميزات
                            </h3>
                            <ul className="space-y-4">
                                {richData.pros.map((pro, i) => (
                                    <li key={i} className="flex gap-3 text-gray-700 dark:text-gray-300 font-bold text-sm">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                        {pro}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-red-50 dark:bg-red-900/10 p-8 rounded-[2rem] border border-red-100 dark:border-red-500/10">
                            <h3 className="text-xl font-black text-red-700 dark:text-red-400 mb-6 flex items-center gap-2">
                                <ThumbsDown className="w-6 h-6" /> العيوب
                            </h3>
                            <ul className="space-y-4">
                                {richData.cons.map((con, i) => (
                                    <li key={i} className="flex gap-3 text-gray-700 dark:text-gray-300 font-bold text-sm">
                                        <X className="w-5 h-5 text-red-500 shrink-0" />
                                        {con}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                )}

                {/* Install Steps Timeline */}
                {richData?.install_steps && (
                    <section className="bg-white dark:bg-[#1e1e1e] p-8 md:p-12 rounded-[2.5rem] border border-gray-100 dark:border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl"></div>
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-8 flex items-center gap-3 relative z-10">
                            <Zap className="text-brand-500" /> خطوات التثبيت الصحيحة
                        </h2>
                        <div className="relative z-10 space-y-8">
                            {richData.install_steps.map((step, idx) => (
                                <div key={idx} className="flex gap-6">
                                    <div className="flex flex-col items-center">
                                        <div className="w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center font-black text-lg shadow-lg shadow-brand-500/30">
                                            {step.step_number}
                                        </div>
                                        {idx !== richData.install_steps.length - 1 && (
                                            <div className="w-0.5 flex-1 bg-gray-200 dark:bg-white/10 my-2"></div>
                                        )}
                                    </div>
                                    <div className="pb-2">
                                        <h3 className="text-lg font-black text-gray-900 dark:text-white mb-2">{step.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* FAQ */}
                {richData?.faq && (
                    <section>
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <HelpCircle className="text-brand-500" /> أسئلة شائعة
                        </h2>
                        <div className="space-y-4">
                            {richData.faq.map((item, idx) => (
                                <div key={idx} className="bg-white dark:bg-[#1e1e1e] p-6 rounded-2xl border border-gray-100 dark:border-white/5">
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex gap-2">
                                        <span className="text-brand-500">Q:</span> {item.q}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm pl-6">{item.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
                
                {/* Bottom Banner */}
                <AdBannerDesktop />
                <AdBannerMobile />

                {/* Download CTA Block */}
                <div id="download-cta" className="bg-[#0f172a] dark:bg-black rounded-[2.5rem] p-8 md:p-12 border border-gray-800 dark:border-white/10 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="relative z-10 text-center md:text-right">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-6">جاهز للبدء؟</h2>
                        <p className="text-gray-400 mb-8 max-w-2xl text-lg">
                            {richData?.download_cta_text || "ابدأ تحميل اللعبة الآن بأقصى سرعة ممكنة."}
                        </p>
                        
                        <div className="space-y-4">
                             {(game.downloadLinks || []).map((link, idx) => (
                                 <button 
                                    key={idx}
                                    onClick={(e) => handleDownloadClick(e, link.url)}
                                    className="w-full flex items-center justify-between p-5 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-brand-500 rounded-2xl transition-all group cursor-pointer"
                                 >
                                     <div className="flex items-center gap-4">
                                         <div className={`p-3 rounded-xl ${link.type === 'torrent' ? 'bg-orange-900/30 text-orange-500' : 'bg-brand-900/30 text-brand-500'}`}>
                                            {link.type === 'torrent' ? <Zap size={24} /> : <Server size={24} />}
                                         </div>
                                         <div className="text-right">
                                             <div className="text-white font-bold text-lg">{link.label || link.name || "تحميل مباشر"}</div>
                                             <div className="text-gray-500 text-xs font-mono">{link.type === 'torrent' ? 'TURBO TORRENT' : 'DIRECT LINK'}</div>
                                         </div>
                                     </div>
                                     <div className="bg-brand-600 text-white px-4 py-2 rounded-lg font-bold text-sm group-hover:bg-brand-500 transition-colors">تحميل</div>
                                 </button>
                             ))}
                        </div>
                        <div className="mt-8 flex items-center justify-center gap-2 text-gray-500 text-xs font-bold">
                            <ShieldCheck size={14} className="text-green-500" />
                            جميع الملفات تم فحصها وخالية من الفيروسات
                        </div>
                    </div>
                </div>

            </main>

            {/* Sidebar (Right) - Sticky */}
            <aside className="lg:col-span-4 space-y-8">
                 <div className="sticky top-24 space-y-8">
                     
                     {/* Smart Link Ad Widget */}
                     <SmartLinkWidget />

                     {/* Info Card */}
                     <div className="bg-white dark:bg-[#1e1e1e] rounded-3xl border border-gray-100 dark:border-white/5 overflow-hidden shadow-sm">
                         <div className="bg-gray-50 dark:bg-[#0b1120] p-4 text-center border-b border-gray-200 dark:border-white/5">
                             <h3 className="font-black text-gray-900 dark:text-white">معلومات سريعة</h3>
                         </div>
                         <div className="p-2">
                             <InfoRow label="المطور" value={game.developer} icon={Monitor} />
                             <InfoRow label="الحجم" value={game.size} ltr icon={HardDrive} />
                             <InfoRow label="الإصدار" value={game.version || 'Latest'} ltr icon={Zap} />
                             <InfoRow label="التقييم" value={game.rating} icon={Star} color="text-yellow-500" />
                         </div>
                     </div>

                     {/* Scores */}
                     {richData?.scores && (
                         <div className="bg-white dark:bg-[#1e1e1e] rounded-3xl border border-gray-100 dark:border-white/5 p-6 shadow-sm">
                             <h3 className="font-black text-gray-900 dark:text-white mb-4 flex items-center gap-2"><Trophy className="text-brand-500 w-5 h-5"/> تقييماتنا</h3>
                             <div className="space-y-4">
                                 <ScoreRow label="الجرافيكس" score={richData.scores.graphics} />
                                 <ScoreRow label="أسلوب اللعب" score={richData.scores.gameplay} />
                                 <ScoreRow label="القصة" score={richData.scores.story} />
                                 <ScoreRow label="القيمة" score={richData.scores.value} />
                             </div>
                         </div>
                     )}

                     {/* Requirements Widget */}
                     {(richData?.requirements || game.minReqs) && (
                        <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                             <div className="relative z-10">
                                 <h3 className="font-black mb-4 flex items-center gap-2"><Cpu className="text-brand-400"/> المتطلبات</h3>
                                 <div className="space-y-4 text-sm">
                                     <div>
                                         <span className="block text-gray-400 text-xs font-bold uppercase mb-1">الحد الأدنى</span>
                                         <p className="font-mono bg-white/5 p-2 rounded-lg text-xs leading-relaxed">{richData?.requirements?.min || game.minReqs.graphics}</p>
                                     </div>
                                     <div>
                                         <span className="block text-brand-400 text-xs font-bold uppercase mb-1">الموصى به</span>
                                         <p className="font-mono bg-white/10 p-2 rounded-lg text-xs leading-relaxed border border-white/10">{richData?.requirements?.rec || game.recReqs.graphics}</p>
                                     </div>
                                 </div>
                             </div>
                        </div>
                     )}
                 </div>
            </aside>
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ label, value, ltr, icon: Icon, color = "text-gray-500 dark:text-gray-400" }: any) => (
    <div className="flex justify-between items-center p-3 hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl transition-colors border-b border-gray-50 dark:border-white/5 last:border-0">
        <span className="text-gray-500 dark:text-gray-400 text-xs font-bold flex items-center gap-2"><Icon size={14} className="opacity-70"/> {label}</span>
        <span className={`text-sm font-bold text-gray-900 dark:text-white ${color} ${ltr ? 'font-mono' : ''}`} dir={ltr ? 'ltr' : 'rtl'}>{value}</span>
    </div>
);

const ScoreRow = ({ label, score }: { label: string, score: number }) => (
    <div>
        <div className="flex justify-between text-xs font-bold mb-1">
            <span className="text-gray-600 dark:text-gray-300">{label}</span>
            <span className="text-brand-600 dark:text-brand-400">{score}/10</span>
        </div>
        <div className="h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-brand-500 rounded-full" style={{ width: `${score * 10}%` }}></div>
        </div>
    </div>
);

export default GameDetails;
