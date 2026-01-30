
import React, { useEffect } from 'react';
import { Gamepad2, ShieldCheck, Zap, Users, DownloadCloud, RefreshCw, Heart } from 'lucide-react';

const About: React.FC = () => {
  useEffect(() => {
    document.title = "من نحن - PickAndPlay";
    window.scrollTo(0, 0);
  }, []);

  const features = [
    { icon: Gamepad2, title: "مكتبة شاملة", desc: "من ألعاب الزمن الجميل (PS1, PS2) إلى ألعاب الجيل القادم (PS5) والكمبيوتر." },
    { icon: DownloadCloud, title: "روابط مباشرة", desc: "تحميل سريع وسهل بدون تعقيدات أو إعلانات مزعجة." },
    { icon: ShieldCheck, title: "آمن وموثوق", desc: "نحرص على تقديم محتوى آمن وتجربة مستخدم خالية من المخاطر." },
    { icon: RefreshCw, title: "تحديث مستمر", desc: "إضافة أحدث ألعاب الـ PC ونسخ الـ APK المعدلة يومياً." }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-[#0b1120]">
      <div className="max-w-4xl mx-auto">
          
          {/* Hero Section */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center justify-center p-3 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-2xl mb-6 shadow-sm">
                <Users size={32} />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">
              من نحن
            </h1>
            <div className="bg-white dark:bg-[#1e1e1e] p-8 md:p-10 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-white/5">
                <p className="text-xl text-gray-700 dark:text-gray-300 leading-loose font-medium">
                    أهلاً بك في <span className="text-brand-600 dark:text-brand-500 font-bold">PickAndPlay</span>، وجهتك العربية الأولى لعالم الألعاب.
                    <br className="my-4 block" />
                    نحن فريق من اللاعبين العرب، قررنا بناء منصة تحترم المستخدم: لا نوافذ منبثقة مزعجة، لا روابط وهمية، فقط <span className="text-gray-900 dark:text-white font-bold underline decoration-brand-500 underline-offset-4">اختر والعب</span>.
                </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {features.map((f, i) => (
                <div key={i} className="group bg-white dark:bg-[#1e1e1e] p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-white/5 hover:-translate-y-1">
                    <div className="w-14 h-14 bg-gray-50 dark:bg-white/5 rounded-2xl flex items-center justify-center text-brand-600 dark:text-brand-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                        <f.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{f.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                        {f.desc}
                    </p>
                </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="relative overflow-hidden bg-gradient-to-r from-brand-600 to-brand-800 rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl shadow-brand-500/30">
              <div className="relative z-10">
                  <Heart className="w-12 h-12 mx-auto mb-6 text-red-400 fill-red-400 animate-pulse" />
                  <h2 className="text-3xl md:text-4xl font-black mb-6">صنع بشغف للاعبين</h2>
                  <p className="text-lg md:text-xl text-brand-50 font-medium leading-relaxed max-w-2xl mx-auto">
                      هدفنا هو توفير تجربة استخدام تليق باللاعب العربي. إذا كان لديك اقتراح أو واجهت مشكلة، نحن هنا للاستماع.
                  </p>
              </div>
              {/* Decorative Background */}
              <div className="absolute top-0 left-0 w-full h-full opacity-10">
                  <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
                  <div className="absolute bottom-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default About;
