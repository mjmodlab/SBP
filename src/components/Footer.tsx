import { Logo } from "./Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  const linkGroups = [
    {
      title: "কোম্পানি (Company)",
      links: [
        { label: "আমাদের সম্পর্কে (About Us)", href: "#why-choose-us" },
        { label: "কীভাবে কাজ করে (How It Works)", href: "#how-it-works" },
        { label: "যোগাযোগ (Contact Us)", href: "#" },
      ]
    },
    {
      title: "সহায়তা ও শর্তাবলি (Support & Legal)",
      links: [
        { label: "সাধারণ জিজ্ঞাসা (FAQ)", href: "#" },
        { label: "প্রাইভেসি পলিসি (Privacy Policy)", href: "#" },
        { label: "শর্তাবলি (Terms & Conditions)", href: "#" },
      ]
    },
    {
      title: "পলিসি ও সেন্টার (Center)",
      links: [
        { label: "রিফান্ড পলিসি (Refund Policy)", href: "#" },
        { label: "সাপোর্ট সেন্টার (Support Center)", href: "#" },
      ]
    }
  ];
  
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10 px-6 text-slate-400 font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        {/* Brand group */}
        <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-3 mb-4">
            <Logo className="w-12 h-12" />
            <div className="text-3xl font-black tracking-tight text-white">SBP</div>
          </div>
          <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
            Smart Business Partner (SBP) – একটি নির্ভরযোগ্য অ্যাপ, ঘরে বসে ফ্রিল্যান্স ও পার্ট-টাইম অনলাইন ডিজিটাল আয়ের একাধিক নির্ভরযোগ্য সুযোগ।
          </p>
        </div>
        
        {/* Links grid */}
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {linkGroups.map((group, idx) => (
            <div key={idx} className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-brand-pink-500/20 pb-1 w-full sm:w-auto">
                {group.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a 
                      href={link.href} 
                      className="text-sm text-slate-400 hover:text-brand-pink-400 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
        <p>&copy; {currentYear} Smart Business Partner. সর্বস্বত্ব সংরক্ষিত (All rights reserved).</p>
        <p className="flex items-center gap-1">
          Made for Bangladeshi Digital Entrepreneurs 🇧🇩
        </p>
      </div>
    </footer>
  );
}
