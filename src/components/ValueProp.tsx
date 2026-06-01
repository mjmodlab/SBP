import { CheckCircle2, Shield, Zap, Smile, HelpCircle, GraduationCap } from "lucide-react";

export function ValueProp() {
  const reasons = [
    {
      icon: <Smile className="w-6 h-6 text-brand-pink-600" />,
      title: "সহজে ব্যবহারযোগ্য অ্যাপ",
      description: "কোনো জটিলতা ছাড়াই অত্যন্ত সহজ ও সাধারণ ডিজাইনে তৈরি অ্যাপ, যা যে কেউ সহজে পরিচালনা করতে পারে।"
    },
    {
      icon: <Zap className="w-6 h-6 text-brand-pink-600" />,
      title: "একাধিক আয়ের সুযোগ",
      description: "রিসেলিং, স্পন্সরশিপ, মাইক্রো টাস্ক এবং রেফারেল সহ নানা উপায়ে একই অ্যাপ থেকে ক্যারিয়ার করার সুবর্ণ সুযোগ।"
    },
    {
      icon: <Shield className="w-6 h-6 text-brand-pink-600" />,
      title: "নিরাপদ ও দ্রুত পেমেন্ট সিস্টেম",
      description: "আপনার কষ্টার্জিত আয় কোনো অতিরিক্ত ঝামেলা ছাড়াই দ্রুত বিকাশ, নগদ বা পার্সোনাল মোবাইল অ্যাকাউন্টে ট্রান্সফার করুন।"
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-brand-pink-600" />,
      title: "২৪/৭ সাপোর্ট",
      description: "কাজের যেকোনো ধাপে সাহায্য করতে আমাদের দক্ষ সাপোর্ট টিম চ্যাট এবং কল সার্ভিসের মাধ্যমে ২৪ ঘণ্টা সক্রিয়।"
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-brand-pink-600" />,
      title: "নতুন ও অভিজ্ঞ সবার জন্য উপযোগী",
      description: "আপনি গৃহিণী, ছাত্র বা ফ্রিল্যান্সার হোন না কেন—সবার জন্য এখানে উপযুক্ত গাইডলাইন এবং কাজের পরিধি রয়েছে।"
    }
  ];

  return (
    <section className="py-24 px-6 bg-slate-50 border-y border-slate-100" id="why-choose-us">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-brand-pink-600 uppercase tracking-widest bg-brand-pink-50 px-3 py-1.5 rounded-full">
            আমাদের সুবিধা সমূহ
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-6 leading-tight">
            কেন আপনি SBP বেছে নেবেন?
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            বাংলাদেশের শীর্ষস্থানীয় এবং শতভাগ নির্ভরযোগ্য স্মার্ট উপার্জন প্ল্যাটফর্ম। কোনো জামানত বা বাড়তি পুঁজি ছাড়াই আজই যোগ দিন।
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <div 
              key={i} 
              className={`p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 group ${
                i === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="w-12 h-12 bg-brand-pink-50 rounded-2xl flex items-center justify-center mb-6 text-brand-pink-600 group-hover:scale-110 duration-200">
                {reason.icon}
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <h3 className="text-xl font-bold text-slate-900 leading-tight">
                  {reason.title}
                </h3>
              </div>
              
              <p className="text-sm text-slate-600 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
