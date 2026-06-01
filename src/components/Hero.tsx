import { Play, Sparkles, LogIn, ArrowRight, X, Check, Laptop, Smartphone } from "lucide-react";
import { useState } from "react";

export function Hero() {
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !name) return;
    setIsRegistered(true);
    setTimeout(() => {
      setShowRegisterModal(false);
      setIsRegistered(false);
      setName("");
      setPhone("");
    }, 2500);
  };

  return (
    <section className="bg-gradient-to-br from-brand-blue-900 via-brand-blue-950 to-slate-950 text-white pt-32 pb-24 px-6 relative overflow-hidden">
      {/* Abstract Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Decorative Blur Spheres */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-pink-600 rounded-full filter blur-[128px] opacity-20"></div>
      <div className="absolute top-20 right-10 w-96 h-96 bg-brand-blue-500 rounded-full filter blur-[128px] opacity-20"></div>

      <div className="max-w-6xl mx-auto relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Copy & Actions */}
        <div className="lg:col-span-7 text-left">
          <div className="inline-flex items-center gap-2 bg-brand-pink-600/15 text-brand-pink-300 border border-brand-pink-500/30 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wide animate-pulse">
            <Sparkles className="w-4 h-4 text-brand-pink-500" />
            SBP – Smart Business Partner
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 tracking-tight text-white drop-shadow-sm">
            আপনার স্মার্ট অনলাইন আয়ের <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-pink-400 to-brand-pink-600">
              যাত্রা শুরু করুন
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl font-bold text-brand-blue-100 mb-6 border-l-4 border-brand-pink-600 pl-4">
            একটি অ্যাপ, আয়ের একাধিক সুযোগ!
          </h2>
          
          <p className="text-base md:text-lg text-slate-300 mb-10 leading-relaxed max-w-2xl">
            রিসেলিং, মাইক্রো জব এবং রেফারেল প্রোগ্রামের মাধ্যমে আয়ের সুযোগ খুঁজুন। সহজে কাজ করুন, নিজের দক্ষতা বাড়ান এবং ডিজিটাল প্ল্যাটফর্মে যুক্ত হন।
          </p>
          
          {/* CTA Buttons Block */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                document.getElementById("download-section")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-2.5 bg-gradient-to-r from-brand-pink-600 to-brand-pink-700 text-white px-7 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-brand-pink-600/30 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer shadow-md text-base"
            >
              <span>📥 Download App</span>
            </button>
            
            <button
              onClick={() => setShowRegisterModal(true)}
              className="flex items-center gap-2 bg-white text-brand-blue-900 hover:bg-brand-blue-50 px-7 py-4 rounded-xl font-bold hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer shadow-md text-base"
            >
              <span>🚀 Register Now</span>
            </button>

            <button
              onClick={() => setShowDemoModal(true)}
              className="flex items-center gap-2 bg-brand-blue-800/60 border border-brand-blue-700 text-brand-blue-100 hover:bg-brand-blue-800/80 hover:text-white px-6 py-4 rounded-xl font-bold hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer text-base"
            >
              <span>▶️ Watch Demo</span>
            </button>
          </div>
        </div>

        {/* Right Column: Mini Interactive Earning App Simulation */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[340px] bg-slate-900/90 border border-slate-800 rounded-[2.5rem] p-4 shadow-2xl shadow-indigo-950/40 relative">
            {/* Top Speaker/Notch */}
            <div className="w-32 h-6 bg-slate-950 rounded-full mx-auto mb-4 relative overflow-hidden flex items-center justify-center">
              <div className="w-12 h-1 bg-slate-800 rounded-full"></div>
            </div>

            {/* Simulated UI Screen */}
            <div className="bg-white text-slate-800 rounded-[1.8rem] p-5 overflow-hidden shadow-inner relative flex flex-col min-h-[380px]">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-brand-pink-600 rounded-lg flex items-center justify-center font-bold text-white text-xs">S</div>
                  <div className="text-xs font-bold text-slate-900">SBP Dashboard</div>
                </div>
                <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">Active</span>
              </div>

              {/* Wallet Card */}
              <div className="bg-gradient-to-br from-brand-blue-900 to-brand-blue-800 text-white rounded-2xl p-4 mb-4 shadow-md">
                <p className="text-[10px] text-brand-blue-200 uppercase tracking-wider font-semibold">আপনার মোট ব্যালেন্স</p>
                <div className="text-2xl font-bold mt-1">৳ ৯,৮৪০.০০</div>
                <div className="mt-3 flex justify-between items-center text-[11px] bg-brand-blue-950/50 p-2 rounded-lg text-brand-blue-100">
                  <span>চলতি মাসের আয়: ৳ ৪,৫২০</span>
                  <span className="text-green-400">↑ ১২%</span>
                </div>
              </div>

              {/* Earning Opportunities */}
              <div className="flex-1 flex flex-col gap-2.5">
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">আয়ের উৎস সমূহ</p>
                
                <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">💼</span>
                    <div className="text-left">
                      <div className="text-xs font-bold text-slate-800">পণ্য রিসেলিং</div>
                      <div className="text-[10px] text-slate-400">পুঁজি ছাড়াই কমিশন</div>
                    </div>
                  </div>
                  <span className="text-[11px] text-brand-pink-600 font-bold">৳৩০০-৳৫০০/টি</span>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">🎯</span>
                    <div className="text-left">
                      <div className="text-xs font-bold text-slate-800">মাইক্রো জবস্</div>
                      <div className="text-[10px] text-slate-400">সহজ দৈনিক কাজ</div>
                    </div>
                  </div>
                  <span className="text-[11px] text-brand-pink-600 font-bold">বিজ্ঞাপন দেখুন</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span>⚡ নিরাপদ পেমেন্ট</span>
                <span className="font-bold text-slate-600">bKash / Nagad</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Register Goal Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={() => setShowRegisterModal(false)}></div>
          <div className="bg-white text-slate-800 rounded-3xl p-6 md:p-8 max-w-md w-full relative z-10 shadow-2xl border border-slate-100">
            <button 
              onClick={() => setShowRegisterModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            {isRegistered ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">রেজিস্ট্রেশন সফল হয়েছে!</h3>
                <p className="text-slate-600 text-sm">আপনার অ্যাপে সাইন ইন করার কোডটি এসএমএস-এ পাঠানো হচ্ছে।</p>
              </div>
            ) : (
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">আজই আপনার অ্যাকাউন্ট করুন</h3>
                <p className="text-slate-500 text-sm mb-6">SBP ডিজিটাল আয়ের প্ল্যাটফর্মে যুক্ত হতে নিজের মৌলিক তথ্য দিয়ে ফরমটি পূরণ করুন।</p>
                
                <form onSubmit={handleRegister} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">আপনার নাম (Full Name)</label>
                    <input 
                      type="text" 
                      required 
                      value={name} 
                      onChange={(e) => setName(e.target.value)}
                      placeholder="যেমন: আহসান হাবীব" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-pink-500 focus:bg-white focus:ring-2 focus:ring-brand-pink-100 outline-none transition-all"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">মোবাইল নম্বর (Phone Number)</label>
                    <input 
                      type="tel" 
                      required 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="যেমন: 017XXXXXXXX"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-pink-500 focus:bg-white focus:ring-2 focus:ring-brand-pink-100 outline-none transition-all"
                    />
                  </div>

                  <div className="flex items-start gap-2.5 my-1">
                    <input type="checkbox" required id="agree" className="mt-1 accent-brand-pink-600" />
                    <label htmlFor="agree" className="text-xs text-slate-500 cursor-pointer">আমি ব্যবহারের শর্তাবলি এবং প্রাইভেসি পলিসির সাথে একমত প্রকাশ করছি।</label>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-brand-pink-600 text-white font-bold py-3.5 rounded-xl hover:bg-brand-pink-700 transition-colors shadow-md mt-2 flex items-center justify-center gap-2"
                  >
                    <span>নিবন্ধন সম্পন্ন করুন</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Watch Demo Modal */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={() => setShowDemoModal(false)}></div>
          <div className="bg-white text-slate-800 rounded-3xl p-6 md:p-8 max-w-2xl w-full relative z-10 shadow-2xl border border-slate-100">
            <button 
              onClick={() => setShowDemoModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-2">SBP কীভাবে ব্যবহার করবেন? (Demo)</h3>
            <p className="text-slate-500 text-sm mb-6">অ্যাপের মাধ্যমে পণ্য রিসেলিং এবং মাইক্রো জব করার সহজ নিয়ম দেখে নিন মাত্র ২ মিনিটে।</p>
            
            {/* Aspect box representing real step video/guide layout */}
            <div className="aspect-video bg-slate-900 rounded-2xl flex flex-col items-center justify-center gap-3 text-slate-400 p-4 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue-900/40 to-brand-pink-600/20 z-0"></div>
              {/* Play symbol pulse */}
              <div className="w-16 h-16 bg-brand-pink-600 text-white rounded-full flex items-center justify-center shadow-lg relative z-10 cursor-pointer hover:scale-110 active:scale-95 transition-all">
                <Play className="w-7 h-7 fill-white ml-1" />
              </div>
              <span className="text-xs font-bold text-white relative z-10 select-none bg-slate-950/50 backdrop-blur-md px-3 py-1 rounded-full">ভিডিও গাইড চালু করুন</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <div className="text-xs font-bold text-brand-pink-600 uppercase mb-1">ধাপ ১: কাজ বাছাই করুন</div>
                <p className="text-xs text-slate-500">আপনার সাধ্যমতো কাজ পছন্দ করুন বা রিসেলিং প্রোডাক্ট শেয়ার করুন।</p>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <div className="text-xs font-bold text-brand-pink-600 uppercase mb-1">ধাপ ২: ইনস্ট্যান্ট ক্যাশআউট</div>
                <p className="text-xs text-slate-500">কাজ শেষ করে নির্দিষ্ট পয়েন্ট সরাসরি বিকাশ বা নগদ-এ ক্যাশআউট করুন।</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
