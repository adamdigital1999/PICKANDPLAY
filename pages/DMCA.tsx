
import React, { useEffect } from 'react';
import { Scale, Mail, FileWarning, ExternalLink } from 'lucide-react';

const DMCA: React.FC = () => {
  useEffect(() => {
    document.title = "حقوق الملكية (DMCA) - PickAndPlay";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-[#0b1120]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center justify-center p-4 bg-white dark:bg-[#1e1e1e] rounded-full shadow-lg mb-6 border border-gray-100 dark:border-white/5">
                <Scale className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">حقوق الملكية الفكرية (DMCA)</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
                نحن ملتزمون بحماية حقوق المبدعين والتعامل بجدية مع أي انتهاك لحقوق الطبع والنشر.
            </p>
        </div>

        <div className="bg-white dark:bg-[#1e1e1e] rounded-[2.5rem] p-8 md:p-12 border border-gray-100 dark:border-white/5 shadow-xl shadow-gray-200/50 dark:shadow-none space-y-10">
            
            <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                <p className="leading-9 text-lg font-medium">
                    موقع <strong>PickAndPlay</strong> يحترم حقوق الملكية الفكرية للآخرين ويطلب من مستخدميه القيام بذلك أيضاً.
                </p>
                <p className="leading-9 text-lg font-medium">
                    إذا كنت تعتقد أن عملك قد تم نسخه بطريقة تشكل انتهاكاً لحقوق الطبع والنشر، أو تم انتهاك حقوق الملكية الفكرية الخاصة بك بطريقة أخرى، يرجى تزويدنا بالمعلومات التالية في "إشعار مكتوب".
                </p>
            </div>

            <div className="bg-gray-50 dark:bg-[#0b1120] p-8 rounded-3xl border border-gray-200 dark:border-white/5">
                <h3 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3 text-xl">
                    <FileWarning className="w-6 h-6 text-brand-600" />
                    متطلبات الإشعار (Notice Requirements):
                </h3>
                <ul className="space-y-4 text-gray-700 dark:text-gray-300 font-medium list-none">
                    {[
                        "وصف للعمل المحمي بحقوق الطبع والنشر الذي تدعي أنه تم انتهاكه.",
                        "وصف لمكان وجود المادة التي تدعي أنها تنتهك الحقوق على الموقع (رابط URL).",
                        "بيان منك بأن لديك اعتقاد حسن النية بأن الاستخدام المتنازع عليه غير مصرح به.",
                        "معلومات الاتصال الخاصة بك (الاسم، العنوان، رقم الهاتف، والبريد الإلكتروني).",
                        "توقيع إلكتروني أو فعلي للشخص المخول بالتصرف نيابة عن مالك الحقوق."
                    ].map((item, index) => (
                        <li key={index} className="flex gap-3 items-start">
                            <span className="w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{index + 1}</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex flex-col items-center justify-center pt-8 border-t border-gray-100 dark:border-white/5">
                <p className="font-bold mb-6 text-gray-900 dark:text-white text-lg">يرجى إرسال الإشعار إلى البريد الإلكتروني الرسمي:</p>
                <a 
                    href="mailto:dmca@pickandplay.xyz" 
                    className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-black text-lg transition-all hover:scale-105 hover:shadow-2xl"
                >
                    <Mail className="w-6 h-6" />
                    <span>dmca@pickandplay.xyz</span>
                    <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity absolute top-4 left-4" />
                </a>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-6 font-medium bg-gray-50 dark:bg-white/5 px-4 py-2 rounded-lg">
                    * يتم معالجة الطلبات والرد عليها عادة خلال 24-48 ساعة عمل.
                </p>
            </div>

        </div>
      </div>
    </div>
  );
};

export default DMCA;
