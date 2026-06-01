import { Users, Coins, Map, Award } from "lucide-react";

export function Stats() {
  const stats = [
    {
      icon: <Users className="w-8 h-8 text-white mb-2" />,
      value: "১০০+",
      label: "নিবন্ধিত সক্রিয় সদস্য",
      sub: "100+ Registered Members"
    },
    {
      icon: <Coins className="w-8 h-8 text-white mb-2" />,
      value: "হাজার হাজার",
      label: "সফল উইথড্র ও পেমেন্ট",
      sub: "Thousands of Withdrawals"
    },
    {
      icon: <Map className="w-8 h-8 text-white mb-2" />,
      value: "৬৪ জেলায়",
      label: "সারাদেশব্যাপী সেবা সক্রিয়",
      sub: "Available Across Bangladesh"
    },
    {
      icon: <Award className="w-8 h-8 text-white mb-2" />,
      value: "১০০% বিশ্বস্ত",
      label: "নিরাপদ ডিজিটাল উপার্জন মাধ্যম",
      sub: "Trusted Digital Platform"
    }
  ];

  return (
    <section className="py-16 px-6 bg-gradient-to-r from-brand-blue-900 to-brand-blue-950 text-white relative overflow-hidden">
      {/* Wave shape line decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 divide-brand-blue-800/40">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center pt-6 sm:pt-0 pb-2 sm:pb-0">
              <div className="w-12 h-12 rounded-full bg-brand-pink-600/20 flex items-center justify-center mb-3">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-extrabold mb-1.5 tracking-tight text-white">
                {stat.value}
              </div>
              <div className="text-base font-semibold text-brand-blue-100 mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-brand-pink-300 tracking-wider uppercase font-medium">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
