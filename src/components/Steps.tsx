import { Download, UserCog, TrendingUp } from "lucide-react";

export function Steps() {
  const steps = [
    {
      icon: <Download className="w-8 h-8 text-white" />,
      title: "অ্যাপটি ডাউনলোড করুন",
      subtitle: "Download SBP App",
      description: "গুগল প্লে স্টোর বা অ্যাপ স্টোর থেকে SBP অ্যাপটি আপনার মোবাইল ফোনে ইনস্টল করুন।"
    },
    {
      icon: <UserCog className="w-8 h-8 text-white" />,
      title: "প্রোফাইল সেটআপ করুন",
      subtitle: "Set Up Your Profile",
      description: "আপনার সঠিক নাম ও মোবাইল নম্বর ব্যবহার করে মাত্র ১ মিনিটে প্রোফাইল বা নতুন অ্যাকাউন্ট সেটআপ করুন।"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-white" />,
      title: "ব্যবসা পরিচালনা شروع করুন",
      subtitle: "Start Earning Smartly",
      description: "আপনার আয়ের পছন্দের কাজ বেছে নিন বা রিসেলিং প্রোডাক্ট শেয়ার করে ঘরে বসেই স্মার্ট ডিজিটাল আর্নিং সম্পন্ন করুন।"
    }
  ];

  return (
    <section className="py-24 px-6 bg-slate-50 border-t border-slate-100" id="how-it-works">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-bold text-brand-pink-600 bg-brand-pink-50 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            সহজ কাজের প্রক্রিয়া
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">
            কীভাবে কাজ শুরু করবেন?
          </h2>
          <p className="text-slate-500 text-lg">
            মাত্র ৩টি সাধারণ ধাপ অনুসরণ করেই আপনি আপনার উপার্জনের প্রথম ধাপ অতিক্রম করতে পারবেন
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[15%] right-[15%] h-0.5 bg-slate-200 z-0"></div>

          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-gradient-to-br from-brand-pink-500 to-brand-pink-600 rounded-full flex items-center justify-center border-8 border-slate-50 shadow-lg group-hover:scale-105 duration-300 relative z-10">
                {step.icon}
              </div>
              <div className="w-8 h-8 bg-brand-pink-100 text-brand-pink-700 rounded-full flex items-center justify-center font-bold text-lg mb-4 absolute top-16 -right-2 md:right-auto md:left-1/2 md:ml-6 border-4 border-slate-50 relative z-20">
                {i + 1}
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-1">{step.title}</h3>
              <p className="text-xs font-bold text-brand-pink-600 uppercase tracking-widest mb-3">{step.subtitle}</p>
              <p className="text-sm text-slate-600 leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
