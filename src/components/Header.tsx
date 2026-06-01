import { Download } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo className="w-10 h-10" />
          <span
            className={`font-black text-3xl tracking-tight transition-colors ${
              isScrolled ? "text-brand-blue-900" : "text-white drop-shadow-md"
            }`}
          >
            SBP
          </span>
        </div>

        <button
          onClick={() => {
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: "smooth",
            });
          }}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 ${
            isScrolled
              ? "bg-brand-pink-600 text-white hover:bg-brand-pink-700 hover:shadow-brand-pink-600/30"
              : "bg-white text-brand-blue-900 hover:bg-brand-blue-50"
          }`}
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">ডাউনলোড করুন</span>
          <span className="sm:hidden">ডাউনলোড</span>
        </button>
      </div>
    </header>
  );
}
