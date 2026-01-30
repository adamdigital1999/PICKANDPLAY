
import React, { useEffect } from 'react';
import { Lock, Eye, Cookie, Shield, FileText } from 'lucide-react';

const Privacy: React.FC = () => {
  useEffect(() => {
    document.title = "سياسة الخصوصية - PickAndPlay";
    window.scrollTo(0, 0);
  }, []);

  const Section = ({ title, children, icon: Icon }: any) => (
    <div className="mb-6 bg-white dark:bg-[#1e1e1e] p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
        <h3 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-4 border-b border-gray-100 dark:border-white/5 pb-4">
            <div className="p-2.5 bg-brand-50 dark:bg-brand-900/20 rounded-xl text-brand-600 dark:text-brand-400">
                <Icon className="w-6 h-6" />
            </div>
            {title}
        </h3>
        <div className="text-gray-700 dark:text-gray-300 leading-8 font-medium space-y-4 text-base md:text-lg">
            {children}
        </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-[#0b1120]">
       <div className="max-w-4xl mx-auto">
           <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center p-4 bg-white dark:bg-[#1e1e1e] rounded-full shadow-lg mb-6 border border-gray-100 dark:border-white/5">
                    <Lock className="w-8 h-8 text-brand-600 dark:text-brand-400" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">سياسة الخصوصية</h1>
                <p className="text-gray-500 dark:text-gray-400 font-medium">نحن نأخذ خصوصيتك على محمل الجد. إليك كيف نتعامل مع بياناتك.</p>
           </div>

           <div className="space-y-6">
                <Section title="جمع المعلومات" icon={Eye}>
                    <p>
                        نحن في <strong>PickAndPlay</strong> نحترم خصوصيتك بشدة. نحن <span className="text-red-500 font-bold">لا نقوم بجمع أي معلومات شخصية</span> تحدد هويتك (مثل الاسم، رقم الهاتف، أو العنوان) عند تصفحك للموقع.
                    </p>
                    <p>
                        قد نقوم بجمع معلومات تقنية غير شخصية تلقائياً، مثل نوع المتصفح، ونظام التشغيل، وعنوان IP، وذلك لتحسين تجربة المستخدم وتحليل أداء الموقع تقنياً فقط.
                    </p>
                </Section>

                <Section title="ملفات تعريف الارتباط (Cookies)" icon={Cookie}>
                    <p>
                        نستخدم ملفات تعريف الارتباط "كوكيز" لتخزين تفضيلاتك البسيطة (مثل تفضيل الوضع الليلي/النهاري) ولتحسين سرعة تحميل الموقع.
                    </p>
                    <p>
                        قد يستخدم شركاؤنا الإعلانيون الكوكيز لعرض إعلانات تتناسب مع اهتماماتك. يمكنك تعطيل الكوكيز من إعدادات المتصفح الخاص بك في أي وقت دون أن يؤثر ذلك على قدرتك على تحميل الألعاب.
                    </p>
                </Section>

                <Section title="أمن المعلومات" icon={Shield}>
                    <p>
                        نحن نتخذ كافة التدابير الأمنية المناسبة لحماية المعلومات. جميع الاتصالات بموقعنا مشفرة باستخدام تقنية SSL (التي تراها كرمز القفل بجانب الرابط).
                    </p>
                    <p>
                        يتم فحص جميع الملفات المرفوعة على خوادمنا بانتظام للتأكد من خلوها من البرمجيات الضارة والفيروسات.
                    </p>
                </Section>
           </div>
           
           <div className="mt-12 text-center text-gray-400 text-sm font-medium">
                آخر تحديث: مارس 2026
           </div>
       </div>
    </div>
  );
};

export default Privacy;
