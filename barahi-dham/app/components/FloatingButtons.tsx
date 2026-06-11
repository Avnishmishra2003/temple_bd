"use client";
import { useEffect, useState } from "react";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* Floating Donate */}
      <button
        onClick={() => scrollTo("donation")}
        className="fixed left-4 bottom-20 z-40 bg-gradient-to-r from-[#FF7A00] to-[#D4AF37] text-white px-4 py-3 rounded-full shadow-2xl font-bold text-sm hover:scale-110 hover:shadow-[0_0_30px_rgba(255,122,0,0.5)] transition-all duration-300 flex items-center gap-2"
      >
        <span className="text-lg">🙏</span>
        <span className="hidden sm:inline">Donate</span>
      </button>

      {/* WhatsApp */}
      <a
        href="https://wa.me/919958004034?text=Jai%20Maa%20Barahi%20Dham!%20I%20have%20a%20query."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-4 bottom-20 z-40 bg-green-500 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl hover:scale-110 hover:bg-green-600 transition-all duration-300"
        title="Chat on WhatsApp"
      >
        💬
      </a>

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-4 bottom-40 z-40 bg-[#7A1F1F] text-white w-10 h-10 rounded-full shadow-xl flex items-center justify-center text-lg hover:bg-[#FF7A00] transition-all duration-300 ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        title="Scroll to top"
      >
        ↑
      </button>
    </>
  );
}
