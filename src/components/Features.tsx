import { Briefcase, Target, Users2, CreditCard } from "lucide-react";

export function Features() {
  const highlights = [
    {
      icon: <Briefcase className="w-7 h-7 text-white" />,
      title: "💼 Reselling Business",
      subtitle: "রিসেলিং বিজনেস",
      description: "কোনো অগ্রিম পুঁজি ছাড়াই অ্যাপে থাকা হাজার হাজার ট্রেন্ডি পণ্য বন্ধুদের ও সোশ্যাল মিডিয়ায় বিক্রি করতে পারবেন। ডেলিভারি ও প্যাকিংয়ের চিন্তা ছাড়াই নিশ্চিত কমিশন উপার্জন করুন।"
    },
    {
      icon: <Target className="w-7 h-7 text-white" />,
      title: "🎯 Micro Jobs",
      subtitle: "মাইক্রো টাস্কিং ও কাজ",
      description: "ছোট ছোট ও সহজ কাজ যেমন সাধারণ রিভিউ দেওয়া, সার্ভে করা, ক্লিপ দেখা অথবা সোশ্যাল মিডিয়া টাস্ক সম্পন্ন করে প্রতিদিন তাৎক্ষণিক পয়েন্ট অর্জন করুন।"
    },
    {
      icon: <Users2 className="w-7 h-7 text-white" />,
      title: "👥 Team Building",
      subtitle: "রেফারেল ও টিম নেটওয়ার্ক",
      description: "নিজের একটি মেম্বার সার্কেল বা নেটওয়ার্ক গড়ে তুলুন। টিম বাড়ার সাথে সাথে রেফারেল বোনাস এবং তাদের সফল কাজের ওপর লাইফটাইম রয়্যালটি কমিশন উপভোগ করুন।"
    },
    {
      icon: <CreditCard className="w-7 h-7 text-white" />,
      title: "💳 Easy Withdraw",
      subtitle: "সহজ টাকা তোলার মাধ্যম",
      description: "বিকাশ, নগদ, এবং রকেট সহ বাংলাদেশের সকল জনপ্রিয় পার্সোনাল ওয়ালেটে এক ক্লিকে সরাসরি উপার্জন উইথড্র করার সুরক্ষিত নির্ভরযোগ্য নিশ্চয়তা।"
    }
  ];

  return (
    <section className="py-24 px-6 bg-white" id="features">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-sm font-bold text-brand-pink-600 bg-brand-pink-50 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            ফিচার হাইলাইটস
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">
            আমাদের মূল আয়ের ফিচারসমূহ
          </h2>
          <p className="text-slate-500 text-lg">
            SBP আপনাকে দেয় একাধিক বিশ্বস্ত উপায় ব্যবহার করে ডিজিটাল আয়ের সম্পূর্ণ স্বাধীনতা
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {highlights.map((item, i) => (
            <div 
              key={i} 
              className="p-8 rounded-3xl border border-slate-100 hover:border-brand-pink-100 hover:shadow-2xl hover:shadow-brand-blue-50/50 transition-all duration-300 flex flex-col md:flex-row gap-6 items-start group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-brand-pink-500 to-brand-pink-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-brand-pink-600/20 group-hover:scale-105 duration-200">
                {item.icon}
              </div>
              <div className="text-left">
                <h3 className="text-xl font-extrabold text-slate-900 mb-1 flex items-center gap-2">
                  {item.title}
                </h3>
                <div className="text-xs font-bold text-brand-pink-600 uppercase tracking-wider mb-3">
                  {item.subtitle}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
