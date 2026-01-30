
import React, { useState, useEffect, useRef } from 'react';
import { X, Copy, Check, Facebook, Twitter, Send, Linkedin, Code, MessageSquare, Link as LinkIcon, Share2, FileText } from 'lucide-react';
import { Game, Article } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: Game | Article;
  type: 'game' | 'article';
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, item, type }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  
  const baseUrl = window.location.origin + window.location.pathname;
  const shareUrl = type === 'game' 
    ? `${baseUrl}#/game/${item.id}`
    : `${baseUrl}#/articles?id=${item.id}`; 

  const title = item.title;
  const image = item.image;
  // @ts-ignore
  const description = type === 'game' ? (item as Game).description : (item as Article).excerpt;
  
  const modalTitle = type === 'game' ? "مشاركة اللعبة" : "مشاركة المقال";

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

  const handleCopy = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  if (!isOpen) return null;

  // --- Advanced Code Generation (GAMES ONLY) ---

  const getGameBBCode = (g: Game) => {
    return `[center][b][size=5][color=#e11d48]تحميل لعبة ${g.title} ${g.arabicTitle ? `- ${g.arabicTitle}` : ''} كاملة برابط مباشر[/color][/size][/b]

[img]${g.image}[/img]

[b][size=4][color=#2563eb]نبذة عن اللعبة:[/color][/size][/b]
${g.description}

[b][size=4][color=#16a34a]معلومات اللعبة:[/color][/size][/b]
[b]الحجم:[/b] ${g.size}
[b]التصنيف:[/b] ${g.category}
[b]الإصدار:[/b] ${g.version || 'Latest'}
[b]الكراك:[/b] ${g.crack || 'Unknown'}

[b][size=4][color=#9333ea]متطلبات التشغيل (الحد الأدنى):[/color][/size][/b]
[b]نظام التشغيل:[/b] ${g.minReqs.os}
[b]المعالج:[/b] ${g.minReqs.processor}
[b]الرام:[/b] ${g.minReqs.memory}
[b]كرت الشاشة:[/b] ${g.minReqs.graphics}
[b]التخزين:[/b] ${g.minReqs.storage}

[url=${shareUrl}][b][size=6]اضغط هنا للتحميل / Download Here[/size][/b][/url]
[/center]`;
  };

  const getMarkdown = () => {
     if (type === 'game') {
         const g = item as Game;
         return `**${g.title}**
${g.description}

**Size:** ${g.size}
**Category:** ${g.category}

[Download Now](${shareUrl})`;
     }
     return '';
  };
  
  // Only generate codes if it is a GAME
  const bbCode = type === 'game' ? getGameBBCode(item as Game) : '';
  const markdown = type === 'game' ? getMarkdown() : '';
  
  const htmlCode = `<div style="border: 1px solid #e5e7eb; padding: 24px; border-radius: 12px; text-align: center; max-width: 450px; font-family: system-ui, sans-serif; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); background: #fff;">
  <img src="${image}" alt="${title}" style="width: 100%; height: 250px; object-fit: cover; border-radius: 8px; margin-bottom: 16px;">
  <h3 style="margin: 0 0 8px; font-size: 1.25rem; color: #111827;">${title}</h3>
  <p style="color: #6b7280; font-size: 0.875rem; line-height: 1.5; margin-bottom: 20px;">${description.substring(0, 100)}...</p>
  <a href="${shareUrl}" style="display: inline-block; background-color: #0d9488; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 700; transition: background 0.2s;">
    تحميل اللعبة
  </a>
</div>`;

  const platforms = [
    { id: 'facebook', icon: Facebook, color: '#1877F2', url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}` },
    { id: 'twitter', icon: Twitter, color: '#1DA1F2', url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`شاهد ${title}`)}&url=${encodeURIComponent(shareUrl)}` },
    { id: 'whatsapp', icon: MessageSquare, color: '#25D366', url: `https://wa.me/?text=${encodeURIComponent(`${title}\n${shareUrl}`)}` },
    { id: 'telegram', icon: Send, color: '#0088cc', url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}` },
    { id: 'linkedin', icon: Linkedin, color: '#0077b5', url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}` },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        ref={modalRef}
        className="bg-white dark:bg-dark-card w-full max-w-2xl rounded-3xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 rounded-lg">
                <Share2 className="w-5 h-5" />
             </div>
             <div>
                <h2 className="text-xl font-black text-gray-900 dark:text-white">{modalTitle}</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">انشر المحتوى مع أصدقائك</p>
             </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-full transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto custom-scrollbar space-y-6">
            
            {/* Social Icons */}
            <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 block">نشر سريع</label>
                <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
                    {platforms.map((platform) => (
                        <a 
                            key={platform.id}
                            href={platform.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 rounded-xl flex items-center justify-center text-white transition-transform hover:scale-110 shadow-lg hover:shadow-xl"
                            style={{ backgroundColor: platform.color }}
                        >
                            <platform.icon className="w-5 h-5" />
                        </a>
                    ))}
                    {/* Added Copy Link Button */}
                    <button 
                        onClick={() => handleCopy(shareUrl, 'social-copy')}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-white transition-transform hover:scale-110 shadow-lg hover:shadow-xl ${copiedSection === 'social-copy' ? 'bg-green-500' : 'bg-gray-700'}`}
                        title="نسخ الرابط"
                    >
                        {copiedSection === 'social-copy' ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            <hr className="border-gray-100 dark:border-white/5" />

            {/* Direct Link (Always Visible) */}
            <CopyField 
                label="رابط مباشر" 
                icon={LinkIcon} 
                text={shareUrl} 
                onCopy={() => handleCopy(shareUrl, 'url')} 
                isCopied={copiedSection === 'url'} 
            />

            {/* Extra Codes - ONLY FOR GAMES */}
            {type === 'game' && (
                <>
                    {/* BBCode (Forums) */}
                    <CopyField 
                        label="كود المنتديات (الموضوع كاملاً)" 
                        icon={MessageSquare} 
                        text={bbCode} 
                        onCopy={() => handleCopy(bbCode, 'bbcode')} 
                        isCopied={copiedSection === 'bbcode'} 
                        isMultiLine
                        height="h-32"
                        note="للمنتديات: يشمل الصور، الوصف، المتطلبات."
                    />

                    {/* Markdown (Discord/Reddit) */}
                    <CopyField 
                        label="كود مارك داون (Discord / Reddit)" 
                        icon={FileText} 
                        text={markdown} 
                        onCopy={() => handleCopy(markdown, 'markdown')} 
                        isCopied={copiedSection === 'markdown'} 
                        isMultiLine
                        height="h-24"
                    />

                    {/* HTML Embed */}
                    <CopyField 
                        label="كود التضمين للمواقع (HTML)" 
                        icon={Code} 
                        text={htmlCode} 
                        onCopy={() => handleCopy(htmlCode, 'html')} 
                        isCopied={copiedSection === 'html'} 
                        isMultiLine
                        height="h-24"
                    />
                </>
            )}

        </div>
      </div>
    </div>
  );
};

// Helper Component for Copy Fields
const CopyField = ({ label, icon: Icon, text, onCopy, isCopied, isMultiLine = false, height = "h-24", note }: any) => (
    <div className="space-y-2">
        <div className="flex justify-between items-end">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <Icon className="w-3.5 h-3.5" />
                {label}
            </label>
            {note && <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold">{note}</span>}
        </div>
        <div className="relative group">
            {isMultiLine ? (
                <textarea 
                    readOnly 
                    value={text} 
                    className={`w-full bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-white/10 rounded-xl p-4 text-xs font-mono text-gray-600 dark:text-gray-300 ${height} focus:outline-none focus:border-brand-500 resize-none custom-scrollbar dir-ltr`}
                    dir="ltr"
                />
            ) : (
                <input 
                    readOnly 
                    value={text} 
                    className="w-full bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-gray-600 dark:text-gray-300 focus:outline-none focus:border-brand-500 dir-ltr"
                    dir="ltr"
                />
            )}
            <button 
                onClick={onCopy}
                className={`absolute top-2 left-2 p-2 rounded-lg text-white font-bold text-xs flex items-center gap-2 transition-all shadow-md ${
                    isCopied ? 'bg-green-500' : 'bg-brand-600 hover:bg-brand-500 opacity-0 group-hover:opacity-100'
                }`}
            >
                {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{isCopied ? 'تم النسخ' : 'نسخ'}</span>
            </button>
        </div>
    </div>
);

export default ShareModal;
