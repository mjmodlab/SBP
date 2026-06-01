import { Play, Apple } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 px-6 bg-white text-center" id="download-section">
      <div className="max-w-5xl mx-auto bg-gradient-to-br from-brand-blue-900 via-brand-blue-950 to-slate-950 p-12 md:p-16 rounded-[2.5rem] border border-brand-blue-800 shadow-2xl relative overflow-hidden text-white">
        {/* Background glow highlights */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-brand-pink-600/10 rounded-full blur-[100px] -translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-blue-500/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-brand-pink-400 text-sm font-bold tracking-widest uppercase bg-brand-pink-400/10 border border-brand-pink-400/20 px-4 py-1.5 rounded-full inline-block mb-6">
            একটি অ্যাপ, অসংখ্য সম্ভাবনা
          </span>
          
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            Ready to Get Started?
          </h2>
          
          <p className="text-lg md:text-xl text-brand-blue-100 mb-8 leading-relaxed font-semibold">
            আজই SBP অ্যাপ ডাউনলোড করুন এবং আপনার ডিজিটাল আয়ের যাত্রা শুরু করুন।
          </p>

          <p className="text-sm md:text-base text-slate-300 mb-12 leading-relaxed opacity-90 max-w-2xl mx-auto">
            Smart Business Partner (SBP) আপনাকে রিসেলিং, মাইক্রো জব এবং টিম বিল্ডিংয়ের মাধ্যমে ডিজিটাল আয়ের সুযোগের সাথে যুক্ত করে। আজই অ্যাপ ডাউনলোড করুন এবং শুরু করুন আপনার স্মার্ট যাত্রা। 🚀
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://github.com/mjmodlab/sbp-app/raw/refs/heads/main/SBP_1.0.0.apk"
              download
              className="flex items-center gap-3.5 bg-white text-brand-blue-950 px-8 py-4.5 rounded-2xl font-bold hover:bg-slate-50 transition-colors w-full sm:w-auto justify-center shadow-lg hover:shadow-brand-blue-800/20 hover:-translate-y-0.5 duration-200"
            >
              <Play className="w-6 h-6 fill-brand-pink-600 text-brand-pink-600 stroke-0" />
              <div className="text-left font-sans">
                <div className="text-[10px] uppercase leading-none opacity-80 mb-1.5 font-bold tracking-wider">Android App Download</div>
                <div className="text-base leading-none text-brand-blue-900 font-extrabold">গুগল প্লে স্টোর</div>
              </div>
            </a>
            
            <button className="flex items-center gap-3.5 bg-brand-blue-800 border border-brand-blue-700 hover:bg-brand-blue-700 hover:border-brand-blue-600 text-white px-8 py-4.5 rounded-2xl font-bold transition-all w-full sm:w-auto justify-center shadow-md hover:-translate-y-0.5 duration-200">
              <Apple className="w-7 h-7 fill-white" />
              <div className="text-left font-sans">
                <div className="text-[10px] uppercase leading-none opacity-80 mb-1.5 font-bold tracking-wider">iOS App Download</div>
                <div className="text-base leading-none text-white font-extrabold">অ্যাপ স্টোর</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
