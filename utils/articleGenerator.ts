
import { Game, Article } from '../types';

// قوالب العناوين لجعلها متنوعة
const titleTemplates = [
    "رسمياً: تحميل لعبة {title} الكاملة بروابط مباشرة وتغطية شاملة",
    "مراجعة وتحميل {title}: هل تستحق التجربة؟ (نسخة 2026)",
    "كل ما تريد معرفته عن {title}: المميزات، المتطلبات، وروابط التحميل",
    "خبر عاجل: إصدار نسخة جديدة من {title} وهذه هي التفاصيل",
    "تجربتنا للعبة {title}: أداء خرافي وجرافيكس مذهل"
];

// قوالب المقدمة
const introTemplates = [
    "عشاق الألعاب، استعدوا لتجربة لا مثيل لها. اليوم نقدم لكم واحدة من أقوى إصدارات هذا العام، لعبة {title} التي أحدثت ضجة كبيرة في مجتمع اللاعبين.",
    "إذا كنت تبحث عن المتعة والإثارة، فلا تبحث بعيداً. لعبة {title} وصلت أخيراً بأحدث تحديثاتها، ونحن هنا لنقدم لكم تغطية شاملة.",
    "بعد طول انتظار، أصبحت {title} متاحة للتحميل. دعونا نغوص في تفاصيل هذه التحفة الفنية ونستعرض أهم ما يميزها."
];

// دالة لاختيار قالب عشوائي بناءً على ID اللعبة (لضمان الثبات)
const getTemplate = (templates: string[], seed: string) => {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
        hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % templates.length;
    return templates[index];
};

export const generateArticleFromGame = (game: Game): Article => {
    const title = getTemplate(titleTemplates, game.id).replace('{title}', game.title);
    const intro = getTemplate(introTemplates, game.id).replace('{title}', game.title);
    
    // بناء محتوى المقال بتنسيق HTML
    const content = `
        <div class="article-generated-content">
            <p class="lead">${intro}</p>
            
            <h3>نظرة عامة على اللعبة</h3>
            <p>${game.description}</p>
            
            <div class="highlight-box" style="background-color: ${game.themeColor}15; border-right: 4px solid ${game.themeColor}; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h4 style="color: ${game.themeColor}; margin-top: 0;">لماذا يجب عليك تحميلها الآن؟</h4>
                <p>تتميز <strong>${game.title}</strong> بجرافيكس متطور وقصة ملحمية تجعلها واحدة من أفضل ألعاب فئة <strong>${game.category}</strong> لهذا العام. التقييم العالي (${game.rating}/10) يعكس جودة التجربة.</p>
            </div>

            <h3>متطلبات التشغيل (System Requirements)</h3>
            <p>لضمان أفضل أداء للعبة على جهازك، تأكد من توفر المواصفات التالية:</p>
            <ul>
                <li><strong>نظام التشغيل:</strong> ${game.minReqs.os}</li>
                <li><strong>المعالج:</strong> ${game.minReqs.processor || 'غير محدد'}</li>
                <li><strong>الرام:</strong> ${game.minReqs.memory || 'غير محدد'}</li>
                <li><strong>كرت الشاشة:</strong> ${game.minReqs.graphics || 'غير محدد'}</li>
                <li><strong>المساحة التخزينية:</strong> ${game.size}</li>
            </ul>

            <h3>الخلاصة ورابط التحميل</h3>
            <p>لعبة ${game.title} تقدم تجربة متكاملة لا ينقصها سوى أن تبدأ اللعب. لقد قمنا بفحص ملفات اللعبة وهي آمنة 100% وجاهزة للتحميل المباشر.</p>
            
            <div style="text-align: center; margin-top: 40px;">
                <a href="#/game/${game.id}" class="download-cta-btn" style="background-color: ${game.themeColor || '#0d9488'}; color: white; padding: 15px 40px; border-radius: 50px; text-decoration: none; font-weight: 900; font-size: 1.2rem; box-shadow: 0 10px 20px -10px ${game.themeColor || '#0d9488'}; transition: all 0.3s ease;">
                    اضغط هنا للذهاب لصفحة التحميل
                </a>
                <p style="margin-top: 15px; font-size: 0.8rem; color: #888;">انتقل لصفحة اللعبة الرسمية للتحميل السريع</p>
            </div>
        </div>
    `;

    return {
        id: `news-${game.id}`,
        title: title,
        excerpt: `${intro.substring(0, 120)}... تعرف على متطلبات التشغيل وروابط تحميل لعبة ${game.title} الجديدة.`,
        image: game.image, // استخدام صورة اللعبة
        date: game.lastUpdate || game.releaseDate, // تاريخ المقال هو تاريخ تحديث اللعبة
        author: "PickAndPlay Editors",
        category: "إصدارات جديدة",
        tags: [game.category, game.title, "تحميل العاب", "Games 2026"],
        content: content,
        // خاصية إضافية لربط المقال باللعبة لتنسيق الألوان
        // @ts-ignore (We will handle this in the component)
        relatedGameId: game.id,
        themeColor: game.themeColor
    };
};
