"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Campaign", href: "#campaign" },
  { label: "Gallery", href: "#gallery" },
  { label: "Donation", href: "#donation" },
  { label: "News", href: "#news" },
  { label: "Volunteer", href: "#volunteer" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [bellPlaying, setBellPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 80) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleBell = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(
        "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3"
      );
      audioRef.current.loop = true;
    }
    if (bellPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setBellPlaying(!bellPlaying);
  };

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/96 shadow-md backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 lg:h-16">
          {/* Logo */}
          <button onClick={() => scrollTo("#home")} className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-[#FF7A00] shrink-0">
              <Image src="/images/logo.jpeg" alt="Barahi Dham Logo" fill className="object-cover" />
            </div>
            <div className="leading-tight text-left">
              <span className={`block font-bold text-sm lg:text-base ${scrolled ? "text-[#7A1F1F]" : "text-white"}`}>
                Barahi Dham
              </span>
              <span className={`block text-[9px] tracking-wider ${scrolled ? "text-[#FF7A00]" : "text-[#D4AF37]"}`}>
                जय माँ बाराही
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded transition-all duration-200 ${
                  active === link.href.replace("#", "")
                    ? "text-[#FF7A00] bg-[#FF7A00]/10"
                    : scrolled
                    ? "text-gray-700 hover:text-[#FF7A00]"
                    : "text-white/90 hover:text-[#D4AF37]"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleBell}
              title={bellPlaying ? "Mute Bell" : "Play Bell"}
              className={`p-1.5 rounded-full transition-all duration-200 text-base ${
                bellPlaying
                  ? "bg-[#FF7A00] text-white"
                  : scrolled
                  ? "bg-gray-100 text-gray-600 hover:bg-[#FF7A00]/20"
                  : "bg-white/20 text-white"
              }`}
            >
              🔔
            </button>
            <button
              onClick={() => scrollTo("#donation")}
              className="hidden sm:block px-3 py-1.5 bg-[#FF7A00] text-white text-xs font-semibold rounded-full shadow hover:bg-[#7A1F1F] transition-all duration-300"
            >
              Donate Now
            </button>
            <button
              className="lg:hidden p-1.5 rounded"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
            >
              <div className="space-y-1">
                <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-1.5" : ""} ${scrolled ? "bg-gray-700" : "bg-white"}`} />
                <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? "opacity-0" : ""} ${scrolled ? "bg-gray-700" : "bg-white"}`} />
                <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""} ${scrolled ? "bg-gray-700" : "bg-white"}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-md border-t border-[#FF7A00]/20 shadow-lg">
          <div className="px-4 py-3 space-y-0.5">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active === link.href.replace("#", "")
                    ? "bg-[#FF7A00]/10 text-[#FF7A00]"
                    : "text-gray-700 hover:bg-[#FF7A00]/5"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#donation")}
              className="w-full mt-1 py-2.5 bg-[#FF7A00] text-white font-semibold rounded-lg text-sm"
            >
              🙏 Donate Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
