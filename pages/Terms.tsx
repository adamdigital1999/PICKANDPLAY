
import React, { useEffect } from 'react';
import { FileText, AlertTriangle, CheckCircle2, XCircle, Scale } from 'lucide-react';

const Terms: React.FC = () => {
  useEffect(() => {
    document.title = "شروط الاستخدام - PickAndPlay";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-[#0b1120]">
      <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">شروط الاستخدام</h1>
            <p className="text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto">استخدامك للموقع يعني موافقتك الصريحة على البنود التالية.</p>
          </div>

          <div className="space-y-8">
            {/* Disclaimer Section - High Visibility */}
            <div className="bg-orange-50 dark:bg-orange-900/10 rounded-3xl border-2 border-orange-200 dark:border-orange-500/20 overflow-hidden p-8 shadow-sm">
                <h3 className="text-2xl font-black text-orange-700 dark:text-orange-400 mb-6 flex items-center gap-3">
                    <AlertTriangle className="w-8 h-8" />
                    إخلاء المسؤولية الهام
                </h3>
                <div className="text-orange-900 dark:text-orange-100/80 leading-loose text-lg font-medium space-y-4">
                    <p>
                        إن المحتوى المتاح على موقع <strong>PickAndPlay</strong> مقدم لأغراض تعليمية، أرشيفية، وتجريبية فقط.
                    </p>
                    <p>
                        نحن لا نستضيف أي ملفات على خوادمنا الخاصة، بل نوفر روابط لمحتوى متاح للعامة على الإنترنت. الموقع غير مسؤول عن أي عطل فني أو ضرر قد يلحق بجهازك نتيجة سوء الاستخدام. تقع مسؤولية استخدام المحتوى وحماية جهازك بالكامل على عاتقك كمستخدم.
                    </p>
                </div>
            </div>

            {/* Terms of Use Section */}
            <div className="bg-white dark:bg-[#1e1e1e] rounded-3xl shadow-lg border border-gray-100 dark:border-white/5 overflow-hidden p-8 md:p-10">
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-8 flex items-center gap-3 border-b border-gray-100 dark:border-white/5 pb-6">
                    <Scale className="w-7 h-7 text-brand-600" />
                    اتفاقية الاستخدام
                </h3>
                
                <div className="grid md:grid-cols-2 gap-10">
                    <div className="bg-green-50 dark:bg-green-900/10 p-6 rounded-2xl border border-green-100 dark:border-green-500/10">
                        <h4 className="flex items-center gap-2 font-bold text-green-800 dark:text-green-400 mb-6 text-lg">
                            <CheckCircle2 className="w-6 h-6" /> المسموح والواجبات:
                        </h4>
                        <ul className="space-y-4 text-gray-700 dark:text-gray-300 font-medium">
                            <li className="flex gap-3 leading-relaxed">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2.5 shrink-0"></span>
                                الموقع مخصص للاستخدام الشخصي غير التجاري.
                            </li>
                            <li className="flex gap-3 leading-relaxed">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2.5 shrink-0"></span>
                                احترام حقوق الملكية الفكرية عند استخدام المواد.
                            </li>
                            <li className="flex gap-3 leading-relaxed">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2.5 shrink-0"></span>
                                الإبلاغ عن أي روابط معطلة أو محتوى مخالف.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-2xl border border-red-100 dark:border-red-500/10">
                        <h4 className="flex items-center gap-2 font-bold text-red-800 dark:text-red-400 mb-6 text-lg">
                            <XCircle className="w-6 h-6" /> المحظورات:
                        </h4>
                        <ul className="space-y-4 text-gray-700 dark:text-gray-300 font-medium">
                            <li className="flex gap-3 leading-relaxed">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2.5 shrink-0"></span>
                                استخدام الموقع في أي نشاط يضر بالآخرين أو يخالف القوانين.
                            </li>
                            <li className="flex gap-3 leading-relaxed">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2.5 shrink-0"></span>
                                محاولة اختراق الموقع أو جمع بيانات المستخدمين.
                            </li>
                            <li className="flex gap-3 leading-relaxed">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2.5 shrink-0"></span>
                                إعادة بيع المحتوى الذي يتم تحميله من الموقع.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
          </div>
      </div>
    </div>
  );
};

export default Terms;
