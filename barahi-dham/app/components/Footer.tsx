"use client";
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Construction Campaign", href: "#campaign" },
  { label: "Gallery", href: "#gallery" },
  { label: "Donation", href: "#donation" },
  { label: "News", href: "#news" },
  { label: "Volunteer", href: "#volunteer" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-to-b from-[#1a0808] to-[#0a0404] text-white">
      {/* CTA Strip */}
      <div className="bg-gradient-to-r from-[#FF7A00] to-[#D4AF37] py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white font-bold text-sm text-center sm:text-left">
            🙏 Be a part of history — Help build Maa Durga's 551-ft temple!
          </p>
          <button onClick={() => scrollTo("#donation")}
            className="px-6 py-2 bg-white text-[#FF7A00] font-bold rounded-full text-sm hover:bg-[#7A1F1F] hover:text-white transition-all duration-300 shrink-0">
            Donate Now
          </button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#D4AF37]">
                <Image src="/images/logo.jpeg" alt="Barahi Dham" fill className="object-cover" />
              </div>
              <div>
                <p className="font-bold text-white text-base">Barahi Dham</p>
                <p className="text-[#D4AF37] text-[10px]">जय माँ बाराही</p>
              </div>
            </div>
            <p className="text-white/50 text-xs leading-relaxed mb-4">
              Sanatan Culture • Faith • Service • Spirituality<br />
              Hussainabad, Palamu, Jharkhand — dedicated to faith, devotion, and Sanatan culture.
            </p>
            <div className="flex gap-2.5">
              {[
                { icon: "📘", label: "Facebook", color: "hover:bg-blue-600", href: "https://facebook.com" },
                { icon: "📸", label: "Instagram", color: "hover:bg-pink-600", href: "https://instagram.com" },
                { icon: "▶", label: "YouTube", color: "hover:bg-red-600", href: "https://youtube.com" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                  className={`w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-base ${s.color} transition-colors duration-300`}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#D4AF37] font-bold text-xs tracking-widest uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button onClick={() => scrollTo(link.href)}
                    className="text-white/60 hover:text-[#D4AF37] text-xs transition-colors duration-200 flex items-center gap-1.5 group">
                    <span className="w-1 h-1 bg-[#FF7A00] rounded-full group-hover:w-2 transition-all duration-200" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#D4AF37] font-bold text-xs tracking-widest uppercase mb-4">Contact</h4>
            <div className="space-y-3 text-white/60 text-xs">
              <div className="flex gap-2">
                <span className="shrink-0">📍</span>
                <p>Barahi Dham, Hussainabad,<br />Palamu, Jharkhand – 822125</p>
              </div>
              <div className="flex gap-2"><span>📞</span><p>+91 99580 04034</p></div>
              <div className="flex gap-2"><span>📧</span><p>info@barahidham.org</p></div>
              <a href="https://maps.google.com/?q=Hussainabad,Palamu,Jharkhand" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-[#FF7A00] text-white text-xs font-semibold rounded-lg transition-colors duration-200 mt-1">
                🗺️ View on Map
              </a>
            </div>
          </div>

          {/* Quick Donate */}
          <div>
            <h4 className="text-[#D4AF37] font-bold text-xs tracking-widest uppercase mb-4">Quick Donate</h4>
            <div className="bg-white/5 rounded-lg p-3.5 border border-white/10 mb-3">
              <p className="text-white/60 text-[10px] mb-0.5">UPI ID</p>
              <p className="text-[#D4AF37] font-mono font-bold text-sm">barahidham@upi</p>
            </div>
            <div className="grid grid-cols-2 gap-1.5 mb-3">
              {[501, 1001, 2100, 5100].map((amt) => (
                <button key={amt} onClick={() => scrollTo("#donation")}
                  className="py-1.5 border border-white/20 rounded-lg text-white/70 text-xs font-semibold hover:bg-[#FF7A00] hover:border-[#FF7A00] hover:text-white transition-all duration-200">
                  ₹{amt.toLocaleString()}
                </button>
              ))}
            </div>
            <button onClick={() => scrollTo("#donation")}
              className="w-full py-2.5 bg-gradient-to-r from-[#FF7A00] to-[#D4AF37] text-white font-bold text-xs rounded-lg hover:shadow-lg transition-all duration-300">
              🙏 Donate Now
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-xs">© 2026 Barahi Dham Trust. All rights reserved.</p>
          <p className="text-white/40 text-xs">Sanatan Culture • Faith • Service • Spirituality</p>
          <p className="text-white/40 text-xs">Hussainabad, Palamu, Jharkhand</p>
        </div>
      </div>
    </footer>
  );
}
