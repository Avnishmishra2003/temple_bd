"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const stats = [
  { value: 500, suffix: "+", label: "Years of Faith", icon: "🕉️" },
  { value: 50000, suffix: "+", label: "Devotees Visited", icon: "🙏" },
  { value: 5, suffix: " Acres", label: "Temple Area", icon: "🏛️" },
  { value: 7, suffix: "+", label: "Planned Structures", icon: "✨" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-12 lg:py-16 bg-[#FFF8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#FF7A00] text-xs font-semibold tracking-[0.3em] uppercase mb-1.5">Sacred Destination</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#7A1F1F] mb-1">About Barahi Dham</h2>
          <div className="divider-ornament"><span className="text-[#D4AF37] text-xl">🪷</span></div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-10">
          {/* Image */}
          <div className={`relative transition-all duration-900 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="relative rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/temple-exterior.jpg"
                alt="Barahi Dham Temple"
                width={600}
                height={380}
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#7A1F1F]/40 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-center">
                <p className="text-white font-semibold text-sm drop-shadow-lg">Barahi Dham — Hussainabad, Palamu</p>
              </div>
            </div>
            <div className="absolute -top-3 -left-3 w-16 h-16 border-t-4 border-l-4 border-[#FF7A00] rounded-tl-xl" />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-4 border-r-4 border-[#D4AF37] rounded-br-xl" />
          </div>

          {/* Text */}
          <div className={`transition-all duration-900 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <h3 className="text-xl sm:text-2xl font-bold text-[#7A1F1F] mb-4">A Living Seat of Sanatan Dharma</h3>
            <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
              <p>
                Barahi Dham is a revered spiritual centre located in the sacred land of{" "}
                <strong className="text-[#7A1F1F]">Hussainabad, Palamu, Jharkhand</strong>. For generations, devotees have
                flocked to this holy site seeking the divine blessings of Maa Durga and the Navagrahas.
              </p>
              <p>
                The Dham is envisioned to become one of India's most magnificent spiritual complexes — featuring a towering{" "}
                <strong className="text-[#FF7A00]">551-ft Maa Durga Temple</strong> and a{" "}
                <strong className="text-[#FF7A00]">151-ft Navagraha Temple</strong> that will draw pilgrims from across the world.
              </p>
              <p>
                Rooted in the values of faith, service, and cultural preservation, Barahi Dham stands as a beacon of{" "}
                <strong className="text-[#7A1F1F]">Sanatan culture</strong> — celebrating the timeless wisdom of ancient India.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Faith", "Devotion", "Service", "Culture"].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-[#FF7A00]/10 text-[#7A1F1F] rounded-full text-xs font-medium border border-[#FF7A00]/30">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-4 bg-white rounded-xl shadow-sm border border-[#D4AF37]/20 card-glow transition-all duration-300 hover:-translate-y-1">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-2xl sm:text-3xl font-bold text-[#FF7A00] mb-0.5">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-600 text-xs font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
