import { MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function SupportChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{ sender: "bot" | "user"; text: string }[]>([
    {
      sender: "bot",
      text: "স্বাগতম! SBP (Smart Business Partner) সম্পর্কে আপনার কোনো জিজ্ঞাসা থাকলে আমাদের জানাতে পারেন।",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setChatHistory((prev) => [...prev, { sender: "user", text: message }]);
    setMessage("");

    // Simulate auto-reply
    setTimeout(() => {
      setChatHistory((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "ধন্যবাদ আপনার বার্তার জন্য। আমাদের একজন সাপোর্ট প্রতিনিধি শীঘ্রই আপনার সাথে যুক্ত হবেন।",
        },
      ]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[calc(100vw-3rem)] sm:w-80 bg-white rounded-2xl shadow-xl shadow-brand-pink-100/50 border border-brand-blue-50 flex flex-col overflow-hidden origin-bottom-right transition-all">
          {/* Header */}
          <div className="bg-brand-pink-600 text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg leading-tight">কাস্টমার সাপোর্ট</h3>
              <p className="text-brand-blue-200 text-xs mt-0.5 flex items-center gap-1.5 font-medium">
                <span className="w-2 h-2 rounded-full bg-green-400 relative">
                  <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75"></span>
                </span>
                অনলাইন
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="h-80 overflow-y-auto p-4 bg-slate-50 flex flex-col gap-4">
            {chatHistory.map((chat, i) => (
              <div
                key={i}
                className={`flex ${chat.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                    chat.sender === "user"
                      ? "bg-brand-pink-600 text-white rounded-br-sm shadow-sm"
                      : "bg-white text-gray-700 border border-gray-100 rounded-bl-sm shadow-sm"
                  }`}
                >
                  {chat.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-gray-100">
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="আপনার মেসেজ লিখুন..."
                className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 text-sm outline-none focus:border-brand-pink-500 focus:bg-white focus:ring-2 focus:ring-brand-pink-100 transition-all font-sans"
              />
              <button
                type="submit"
                className="w-10 h-10 shrink-0 bg-brand-pink-600 text-white rounded-full flex items-center justify-center hover:bg-brand-blue-700 transition-colors"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-brand-pink-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-brand-pink-600/30 hover:bg-brand-blue-700 hover:scale-105 active:scale-95 transition-all"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
}
