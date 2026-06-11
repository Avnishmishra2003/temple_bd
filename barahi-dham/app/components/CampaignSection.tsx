"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const components = [
  { icon: "🛕", title: "Maa Durga Temple", desc: "551-ft grand temple — the spiritual centrepiece of Barahi Dham", color: "border-[#FF7A00]" },
  { icon: "🌟", title: "Navagraha Temple", desc: "151-ft celestial temple honoring the nine planetary deities", color: "border-[#D4AF37]" },
  { icon: "🏘️", title: "Devotee Facilities", desc: "Dharamshala, prasadam hall, and modern pilgrim amenities", color: "border-[#7A1F1F]" },
  { icon: "🧘", title: "Spiritual Center", desc: "Meditation hall, yoga ashram, and Vedic study centre", color: "border-green-600" },
];

const objectives = [
  { icon: "🗺️", text: "Religious Tourism Hub" },
  { icon: "🌱", text: "Community Development" },
  { icon: "✨", text: "Spiritual Growth" },
  { icon: "🎭", text: "Cultural Preservation" },
  { icon: "💼", text: "Local Employment" },
  { icon: "📚", text: "Vedic Education" },
];

export default function CampaignSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="campaign" ref={ref} className="py-12 lg:py-16 bg-gradient-to-b from-white to-[#FFF8EC] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#FF7A00]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#FF7A00] text-xs font-semibold tracking-[0.3em] uppercase mb-1.5">Temple Construction</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#7A1F1F] mb-1">The Grand Campaign</h2>
          <div className="divider-ornament"><span className="text-[#D4AF37] text-xl">🛕</span></div>
          <p className="text-gray-600 max-w-2xl mx-auto mt-2 text-sm">
            A world-class spiritual complex that will stand as an eternal testament to faith, devotion, and the glory of Sanatan Dharma.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 items-center mb-10">
          <div className={`transition-all duration-900 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="relative rounded-xl overflow-hidden shadow-xl group">
              <Image
                src="/images/temple-current.jpg"
                alt="Temple Construction Vision"
                width={600}
                height={400}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-600"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#7A1F1F]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-[#D4AF37] text-xs font-semibold mb-0.5">एक ईट आपकी, आस्था हमारी</p>
                <p className="text-white text-base font-bold">मिलकर बनाएेमे माँ का भव्य धाम</p>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-900 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <h3 className="text-xl font-bold text-[#7A1F1F] mb-4">Complex Components</h3>
            <div className="space-y-3">
              {components.map((comp, i) => (
                <div key={comp.title} className={`flex items-start gap-3 p-3 bg-white rounded-xl border-l-4 ${comp.color} shadow-sm hover:shadow-md transition-shadow`} style={{ transitionDelay: `${i * 80 + 300}ms` }}>
                  <span className="text-2xl mt-0.5">{comp.icon}</span>
                  <div>
                    <h4 className="font-bold text-[#7A1F1F] text-sm">{comp.title}</h4>
                    <p className="text-gray-600 text-xs">{comp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Night Vision Banner */}
        <div className={`rounded-xl overflow-hidden shadow-xl mb-8 transition-all duration-900 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="relative h-56 sm:h-72">
            <Image src="/images/temple-vision.jpg" alt="Temple Night Vision" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="px-6 sm:px-12 max-w-xl">
                <p className="text-[#D4AF37] text-xs font-semibold tracking-widest uppercase mb-2">3D Architectural Vision</p>
                <h3 className="text-xl sm:text-3xl font-bold text-white mb-2">
                  A Spiritual Complex <br /><span className="text-[#D4AF37]">Like No Other</span>
                </h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                  The night-lit architectural render showcases meticulously planned gardens, water features, and the magnificent central temple complex — a vision becoming reality.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Objectives Grid */}
        <div className={`transition-all duration-700 delay-600 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h3 className="text-center text-lg font-bold text-[#7A1F1F] mb-5">Our Objectives</h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {objectives.map((obj) => (
              <div key={obj.text} className="text-center p-3 bg-white rounded-xl shadow-sm border border-[#D4AF37]/20 hover:border-[#FF7A00]/40 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                <div className="text-2xl mb-1">{obj.icon}</div>
                <p className="text-gray-700 text-[10px] font-medium leading-tight">{obj.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
