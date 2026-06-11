"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const attractions = [
  {
    icon: "🛕",
    title: "Maa Durga Temple",
    subtitle: "Proposed Height: 551 Feet",
    description: "The crown jewel of Barahi Dham — a 551-ft towering marvel dedicated to Maa Durga, destined to become one of the tallest temple structures in India.",
    image: "/images/temple-current.jpg",
    badge: "Flagship Project",
    badgeColor: "bg-[#FF7A00]",
  },
  {
    icon: "🌟",
    title: "Navagraha Temple",
    subtitle: "Proposed Height: 151 Feet",
    description: "A grand 151-ft Navagraha Temple to honor the nine celestial bodies, offering devotees a unique astrological and spiritual experience.",
    image: "/images/temple-vision.jpg",
    badge: "Coming Soon",
    badgeColor: "bg-[#7A1F1F]",
  },
  {
    icon: "🙏",
    title: "Hanuman Statue",
    subtitle: "Divine Guardian",
    description: "A majestic Hanuman statue standing as a powerful sentinel over Barahi Dham, symbolizing strength, devotion, and protection.",
    image: "/images/hanuman.jpg",
    badge: "Iconic",
    badgeColor: "bg-[#D4AF37] !text-gray-900",
  },
  {
    icon: "🎪",
    title: "Spiritual Events",
    subtitle: "Year-Round Programs",
    description: "Regular pujas, yagnas, kirtans, and cultural programs celebrating the richness of Sanatan Dharma throughout the year.",
    badge: "Active",
    badgeColor: "bg-green-600",
  },
  {
    icon: "🏛️",
    title: "Devotee Facilities",
    subtitle: "World-Class Amenities",
    description: "Modern dharamshala, prasadam hall, meditation center, and visitor facilities designed to make every pilgrimage comfortable.",
    badge: "Planned",
    badgeColor: "bg-blue-600",
  },
  {
    icon: "🌿",
    title: "Religious Tourism",
    subtitle: "Palamu's Spiritual Crown",
    description: "Positioned to be Jharkhand's premier spiritual tourism destination, attracting pilgrims and tourists from across India and the world.",
    badge: "Vision",
    badgeColor: "bg-purple-600",
  },
];

export default function AttractionsSection() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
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
    <section id="attractions" ref={ref} className="py-12 lg:py-16 bg-gradient-to-b from-[#FFF8EC] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#FF7A00] text-xs font-semibold tracking-[0.3em] uppercase mb-1.5">Key Attractions</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#7A1F1F] mb-1">Wonders of Barahi Dham</h2>
          <div className="divider-ornament"><span className="text-[#D4AF37] text-xl">🕉️</span></div>
          <p className="text-gray-600 max-w-xl mx-auto mt-2 text-sm">
            Discover the divine attractions that make Barahi Dham a truly extraordinary spiritual destination.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {attractions.map((item, i) => (
            <div
              key={item.title}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`group relative bg-white rounded-xl overflow-hidden shadow-sm card-glow cursor-pointer transition-all duration-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {item.image && (
                <div className="relative h-40 overflow-hidden">
                  <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-600 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className={`absolute top-2 right-2 ${item.badgeColor} text-white text-xs font-bold px-2.5 py-0.5 rounded-full`}>
                    {item.badge}
                  </div>
                </div>
              )}
              {!item.image && (
                <div className="relative h-24 bg-gradient-to-br from-[#FF7A00]/10 to-[#D4AF37]/10 flex items-center justify-center">
                  <span className="text-5xl opacity-30">{item.icon}</span>
                  <div className={`absolute top-2 right-2 ${item.badgeColor} text-white text-xs font-bold px-2.5 py-0.5 rounded-full`}>
                    {item.badge}
                  </div>
                </div>
              )}
              <div className="p-4">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <h3 className="text-sm font-bold text-[#7A1F1F] group-hover:text-[#FF7A00] transition-colors leading-tight">{item.title}</h3>
                    <p className="text-[#D4AF37] text-[11px] font-semibold">{item.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-xs leading-relaxed">{item.description}</p>
              </div>
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF7A00] to-[#D4AF37] transform transition-transform duration-300 ${hovered === i ? "scale-x-100" : "scale-x-0"} origin-left`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
