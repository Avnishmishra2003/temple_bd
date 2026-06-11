"use client";
import { useEffect, useRef, useState } from "react";

const stages = [
  { icon: "💡", title: "Vision Announcement", year: "2022", desc: "The divine vision of a 551-ft Maa Durga Temple was announced, inspiring devotees across the country.", status: "done" },
  { icon: "🗺️", title: "Land Preparation", year: "2023", desc: "Sacred land in Hussainabad, Palamu, Jharkhand identified and prepared for the grand temple complex.", status: "done" },
  { icon: "🪷", title: "Bhoomi Pujan", year: "2024", desc: "The auspicious Bhoomi Pujan ceremony performed with Vedic rituals marking the official start of construction.", status: "done" },
  { icon: "⚙️", title: "Foundation", year: "2025", desc: "Deep foundation work commenced using advanced engineering techniques to support the towering structure.", status: "active" },
  { icon: "🏗️", title: "Construction Phase", year: "2026–2028", desc: "Main construction of the temple complex including the central shrine, Navagraha Temple, and visitor facilities.", status: "upcoming" },
  { icon: "🎊", title: "Completion & Inauguration", year: "2029", desc: "Grand inauguration of Barahi Dham as a fully operational spiritual complex open to devotees worldwide.", status: "upcoming" },
];

export default function TimelineSection() {
  const [visible, setVisible] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    stages.forEach((_, i) => {
      setTimeout(() => setRevealed((prev) => [...prev, i]), i * 150);
    });
  }, [visible]);

  return (
    <section ref={ref} className="py-12 lg:py-16 bg-gradient-to-b from-[#7A1F1F] to-[#4a1010] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="text-[16rem] font-bold text-white leading-none absolute -right-10 top-1/2 -translate-y-1/2 select-none">🕉</div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase mb-1.5">Our Journey</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-2">Construction Timeline</h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xl">🛕</span>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#D4AF37] via-[#FF7A00] to-[#D4AF37]/30 -translate-x-1/2 hidden lg:block" />

          <div className="space-y-5 lg:space-y-0">
            {stages.map((stage, i) => (
              <div
                key={stage.title}
                className={`relative flex flex-col lg:flex-row items-center gap-3 lg:gap-0 lg:mb-5 transition-all duration-600 ${revealed.includes(i) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
              >
                {/* Card */}
                <div className={`w-full lg:w-5/12 ${i % 2 === 0 ? "lg:pr-10 lg:text-right" : "lg:pl-10 lg:text-left"}`}>
                  <div className={`p-4 rounded-xl shadow-lg border transition-all duration-300 hover:-translate-y-0.5 ${
                    stage.status === "done" ? "bg-white/10 border-[#D4AF37]/40" :
                    stage.status === "active" ? "bg-[#FF7A00]/20 border-[#FF7A00]" :
                    "bg-white/5 border-white/10"
                  }`}>
                    <div className={`flex items-center gap-2.5 mb-2 ${i % 2 === 0 ? "lg:justify-end" : "lg:justify-start"}`}>
                      <span className="text-xl">{stage.icon}</span>
                      <div>
                        <p className="text-[#D4AF37] text-xs font-semibold">{stage.year}</p>
                        <h3 className="text-white font-bold text-sm">{stage.title}</h3>
                      </div>
                    </div>
                    <p className="text-white/70 text-xs leading-relaxed">{stage.desc}</p>
                    {stage.status === "active" && (
                      <span className="inline-block mt-2 px-2.5 py-0.5 bg-[#FF7A00] text-white text-xs font-bold rounded-full animate-pulse">● In Progress</span>
                    )}
                    {stage.status === "done" && (
                      <span className="inline-block mt-2 px-2.5 py-0.5 bg-green-500/20 text-green-400 text-xs font-bold rounded-full border border-green-500/30">✓ Completed</span>
                    )}
                  </div>
                </div>

                {/* Center dot */}
                <div className="relative z-10 hidden lg:flex items-center justify-center w-2/12">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border-4 transition-all duration-300 ${
                    stage.status === "done" ? "bg-[#D4AF37] border-white" :
                    stage.status === "active" ? "bg-[#FF7A00] border-white animate-pulse" :
                    "bg-white/10 border-white/30"
                  }`}>
                    {stage.status === "done" ? "✓" : stage.icon}
                  </div>
                </div>

                <div className="hidden lg:block w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
