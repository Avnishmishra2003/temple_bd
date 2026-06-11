"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.5 + 3) % 100}%`,
  delay: `${(i * 0.7) % 6}s`,
  duration: `${8 + (i % 5) * 2}s`,
  size: i % 3 === 0 ? "text-xl" : "text-sm",
  symbol: ["🪷", "✨", "🌸", "🕉️", "⭐"][i % 5],
}));

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisible(true);
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
      >
        <Image
          src="/images/temple-vision.jpg"
          alt="Barahi Dham Temple Vision"
          fill
          priority
          className="object-cover object-center scale-110"
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#7A1F1F]/40 via-transparent to-[#FF7A00]/20" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className={`absolute particle ${p.size} opacity-70`}
            style={{
              left: p.left,
              bottom: "-10%",
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          >
            {p.symbol}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Sanskrit Shloka */}
        <div
          className={`transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"
          }`}
        >
          <p className="text-[#D4AF37] text-sm sm:text-base tracking-[0.3em] uppercase mb-4 font-light">
            ॐ जय माँ बाराही ॐ
          </p>
        </div>

        {/* Main Title */}
        <div
          className={`transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold text-white leading-tight mb-4">
            Jai Maa{" "}
            <span className="gold-shimmer">Barahi Dham</span>
          </h1>
        </div>

        {/* Divider */}
        <div
          className={`flex items-center justify-center gap-4 my-6 transition-all duration-1000 delay-300 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="text-[#D4AF37] text-2xl">🪷</span>
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Subtitle */}
        <div
          className={`transition-all duration-1000 delay-400 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-white/85 text-base sm:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed mb-8">
            A sacred spiritual destination in{" "}
            <span className="text-[#D4AF37] font-semibold">
              Hussainabad, Palamu, Jharkhand
            </span>{" "}
            — dedicated to faith, devotion, and Sanatan culture.
          </p>
        </div>

        {/* Stats Pills */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-10 transition-all duration-1000 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {[
            { label: "551 ft", sub: "Maa Durga Temple" },
            { label: "151 ft", sub: "Navagraha Temple" },
            { label: "Jharkhand", sub: "Spiritual Hub" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="px-5 py-2 rounded-full border border-[#D4AF37]/50 bg-black/30 backdrop-blur-sm"
            >
              <span className="text-[#D4AF37] font-bold text-sm sm:text-base">
                {stat.label}
              </span>
              <span className="text-white/70 text-xs sm:text-sm ml-2">
                {stat.sub}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-600 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <button
            onClick={() => scrollTo("donation")}
            className="group px-8 py-4 bg-[#FF7A00] text-white font-bold text-lg rounded-full shadow-2xl hover:bg-[#D4AF37] hover:text-[#1a1a1a] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,122,0,0.5)]"
          >
            <span className="mr-2">🙏</span>
            Donate Now
            <span className="ml-2 group-hover:ml-4 transition-all duration-300">→</span>
          </button>
          <button
            onClick={() => scrollTo("campaign")}
            className="px-8 py-4 border-2 border-white/60 text-white font-bold text-lg rounded-full hover:bg-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300 hover:scale-105 backdrop-blur-sm"
          >
            Explore Project
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/60 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#FFF8EC] to-transparent" />
    </section>
  );
}
