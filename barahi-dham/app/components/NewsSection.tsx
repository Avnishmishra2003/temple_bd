"use client";
import { useEffect, useRef, useState } from "react";

const newsItems = [
  { id: 1, category: "Construction Update", categoryColor: "bg-[#FF7A00]", title: "Foundation Work Begins for the 551-ft Maa Durga Temple", excerpt: "The much-anticipated foundation work for the grand Maa Durga Temple has officially commenced. Engineers and devotees gathered to witness this historic moment.", date: "March 15, 2026", readTime: "3 min", image: "/images/temple-current.jpg" },
  { id: 2, category: "Religious Program", categoryColor: "bg-[#7A1F1F]", title: "Grand Navratri Mahotsav Draws 10,000+ Devotees to Barahi Dham", excerpt: "The annual Navratri celebration at Barahi Dham was a spectacular display of faith and devotion, with thousands of pilgrims participating in the nine-day festival.", date: "April 2, 2026", readTime: "4 min", image: "/images/temple-exterior.jpg" },
  { id: 3, category: "Announcement", categoryColor: "bg-[#D4AF37]", title: "Barahi Dham Launches Digital Donation Portal for Global Devotees", excerpt: "Devotees worldwide can now contribute to the temple construction through a secure online donation portal, making it easier to be part of this historic mission.", date: "May 10, 2026", readTime: "2 min", image: "/images/temple-vision.jpg" },
  { id: 4, category: "Milestone", categoryColor: "bg-green-600", title: "Bhoomi Pujan Ceremony Marks a Sacred Beginning", excerpt: "With Vedic chants filling the air, the Bhoomi Pujan ceremony at Barahi Dham marked the auspicious beginning of the temple complex construction.", date: "Jan 26, 2026", readTime: "5 min", image: "/images/hanuman.jpg" },
  { id: 5, category: "Community", categoryColor: "bg-blue-600", title: "500 Volunteers Join the Barahi Dham Seva Campaign", excerpt: "A remarkable outpouring of community spirit saw 500 volunteers from across Jharkhand registering to support the Barahi Dham construction and service programs.", date: "Feb 28, 2026", readTime: "3 min", image: "/images/temple-exterior.jpg" },
  { id: 6, category: "Press Release", categoryColor: "bg-purple-600", title: "Barahi Dham Featured in National Media as Jharkhand's Spiritual Crown", excerpt: "Major national publications and news channels have highlighted Barahi Dham's ambitious vision, bringing global attention to Palamu's spiritual heritage.", date: "June 1, 2026", readTime: "4 min", image: "/images/temple-current.jpg" },
];

const categories = ["All", "Construction Update", "Religious Program", "Announcement", "Community"];

export default function NewsSection() {
  const [visible, setVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const filtered = activeCategory === "All" ? newsItems : newsItems.filter((n) => n.category === activeCategory);

  return (
    <section id="news" ref={ref} className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-7 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#FF7A00] text-xs font-semibold tracking-[0.3em] uppercase mb-1.5">Latest Updates</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#7A1F1F] mb-1">News & Announcements</h2>
          <div className="divider-ornament"><span className="text-[#D4AF37] text-xl">📰</span></div>
        </div>

        <div className={`flex flex-wrap justify-center gap-2 mb-6 transition-all duration-700 delay-150 ${visible ? "opacity-100" : "opacity-0"}`}>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${activeCategory === cat ? "bg-[#FF7A00] text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-[#FF7A00]/10 hover:text-[#FF7A00]"}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, i) => (
            <article key={item.id}
              className={`bg-white rounded-xl overflow-hidden shadow-sm card-glow border border-gray-100 transition-all duration-400 hover:-translate-y-1 cursor-pointer ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="relative h-40 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className={`absolute top-2.5 left-2.5 ${item.categoryColor} text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full`}>{item.category}</div>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 text-gray-400 text-[10px] mb-2">
                  <span>📅 {item.date}</span>
                  <span>•</span>
                  <span>⏱ {item.readTime} read</span>
                </div>
                <h3 className="font-bold text-[#7A1F1F] text-sm leading-snug mb-2 hover:text-[#FF7A00] transition-colors line-clamp-2">{item.title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">{item.excerpt}</p>
                <button className="mt-3 text-[#FF7A00] text-xs font-semibold hover:underline flex items-center gap-1">Read More <span>→</span></button>
              </div>
            </article>
          ))}
        </div>

        <div className={`text-center mt-8 transition-all duration-700 delay-400 ${visible ? "opacity-100" : "opacity-0"}`}>
          <button className="px-7 py-2.5 border-2 border-[#FF7A00] text-[#FF7A00] font-semibold rounded-full text-sm hover:bg-[#FF7A00] hover:text-white transition-all duration-300">
            View All News & Updates
          </button>
        </div>
      </div>
    </section>
  );
}
