"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const allPhotos = [
  { src: "/images/temple-vision.jpg", title: "Temple Night Vision", category: "Temple Complex" },
  { src: "/images/temple-exterior.jpg", title: "Temple Exterior", category: "Temple Complex" },
  { src: "/images/hanuman.jpg", title: "Hanuman Statue", category: "Hanuman Statue" },
  { src: "/images/temple-current.jpg", title: "Current Temple", category: "Construction Progress" },
  { src: "/images/temple-vision.jpg", title: "Architectural Model", category: "Temple Complex" },
  { src: "/images/temple-exterior.jpg", title: "Maa Durga Shrine", category: "Religious Programs" },
  { src: "/images/hanuman.jpg", title: "Divine Guardian", category: "Hanuman Statue" },
  { src: "/images/temple-current.jpg", title: "Construction Phase", category: "Construction Progress" },
];

const categories = ["All", "Temple Complex", "Hanuman Statue", "Construction Progress", "Religious Programs"];

export default function GallerySection() {
  const [visible, setVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight" && lightbox !== null) setLightbox((lightbox + 1) % filtered.length);
      if (e.key === "ArrowLeft" && lightbox !== null) setLightbox((lightbox - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const filtered = activeCategory === "All" ? allPhotos : allPhotos.filter((p) => p.category === activeCategory);

  return (
    <section id="gallery" ref={ref} className="py-12 lg:py-16 bg-[#FFF8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-7 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#FF7A00] text-xs font-semibold tracking-[0.3em] uppercase mb-1.5">Sacred Moments</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#7A1F1F] mb-1">Gallery</h2>
          <div className="divider-ornament"><span className="text-[#D4AF37] text-xl">📸</span></div>
        </div>

        {/* Category Filters */}
        <div className={`flex flex-wrap justify-center gap-2 mb-6 transition-all duration-700 delay-150 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#FF7A00] text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-[#FF7A00] hover:text-[#FF7A00]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((photo, i) => (
            <div
              key={`${photo.src}-${i}`}
              onClick={() => setLightbox(i)}
              className={`break-inside-avoid relative group cursor-pointer rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${(i % 8) * 60}ms` }}
            >
              <Image
                src={photo.src}
                alt={photo.title}
                width={400}
                height={i % 3 === 0 ? 280 : 200}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-semibold text-xs">{photo.title}</p>
                <p className="text-[#D4AF37] text-[10px]">{photo.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="relative max-w-4xl w-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <Image
              src={filtered[lightbox].src}
              alt={filtered[lightbox].title}
              width={800}
              height={560}
              className="rounded-xl object-contain max-h-[80vh] shadow-2xl"
            />
            <div className="absolute bottom-0 left-0 right-0 text-center p-3">
              <p className="text-white font-semibold text-sm">{filtered[lightbox].title}</p>
              <p className="text-[#D4AF37] text-xs">{filtered[lightbox].category}</p>
            </div>
            <button className="absolute left-2 top-1/2 -translate-y-1/2 text-white bg-white/20 hover:bg-[#FF7A00] w-9 h-9 rounded-full flex items-center justify-center transition-colors text-xl" onClick={() => setLightbox((lightbox - 1 + filtered.length) % filtered.length)}>‹</button>
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-white bg-white/20 hover:bg-[#FF7A00] w-9 h-9 rounded-full flex items-center justify-center transition-colors text-xl" onClick={() => setLightbox((lightbox + 1) % filtered.length)}>›</button>
            <button className="absolute top-2 right-2 text-white bg-white/20 hover:bg-red-500 w-7 h-7 rounded-full flex items-center justify-center transition-colors text-sm" onClick={() => setLightbox(null)}>✕</button>
          </div>
        </div>
      )}
    </section>
  );
}
