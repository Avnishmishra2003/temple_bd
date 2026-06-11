"use client";
import { useEffect, useRef, useState } from "react";

export default function ContactSection() {
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="py-12 lg:py-16 bg-gradient-to-b from-white to-[#FFF8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#FF7A00] text-xs font-semibold tracking-[0.3em] uppercase mb-1.5">Get in Touch</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#7A1F1F] mb-1">Contact Us</h2>
          <div className="divider-ornament"><span className="text-[#D4AF37] text-xl">📍</span></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Info */}
          <div className={`transition-all duration-900 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              {[
                { icon: "📍", title: "Address", lines: ["Barahi Dham, Hussainabad", "Palamu, Jharkhand – 822125"] },
                { icon: "📞", title: "Phone", lines: ["+91 99580 04034", "+91 98765 43210"] },
                { icon: "📧", title: "Email", lines: ["info@barahidham.org", "donate@barahidham.org"] },
                { icon: "⏰", title: "Temple Hours", lines: ["Morning: 5:00 AM – 12:00 PM", "Evening: 4:00 PM – 9:00 PM"] },
              ].map((item) => (
                <div key={item.title} className="flex gap-3 p-3.5 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-[#FF7A00]/30 transition-all duration-300">
                  <span className="text-2xl mt-0.5">{item.icon}</span>
                  <div>
                    <p className="font-bold text-[#7A1F1F] text-sm mb-0.5">{item.title}</p>
                    {item.lines.map((line) => <p key={line} className="text-gray-600 text-xs">{line}</p>)}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115001.4!2d84.0!3d24.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d4b5073b20001%3A0x1!2sHussainabad%2C+Palamu%2C+Jharkhand!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Barahi Dham Location"
              />
            </div>
            <a href="https://maps.google.com/?q=Hussainabad,Palamu,Jharkhand" target="_blank" rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 py-2.5 bg-[#FF7A00] text-white font-semibold rounded-xl hover:bg-[#7A1F1F] transition-colors text-sm">
              🗺️ Get Directions
            </a>
          </div>

          {/* Form */}
          <div className={`transition-all duration-900 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <div className="text-5xl mb-3">🙏</div>
                <h3 className="text-xl font-bold text-[#7A1F1F] mb-2">Message Sent!</h3>
                <p className="text-gray-600 text-sm mb-5">Thank you {form.name}. We'll respond within 24 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="px-6 py-2 bg-[#FF7A00] text-white rounded-full font-semibold text-sm">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-base font-bold text-[#7A1F1F] mb-4">Send us a Message</h3>
                <div className="space-y-3.5">
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Name *</label>
                      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Your name"
                        className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:border-[#FF7A00] focus:outline-none text-xs" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:border-[#FF7A00] focus:outline-none text-xs" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Subject</label>
                    <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="How can we help?"
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:border-[#FF7A00] focus:outline-none text-xs" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Message *</label>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5}
                      placeholder="Write your message here..."
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:border-[#FF7A00] focus:outline-none text-xs resize-none" />
                  </div>
                  <button type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-[#FF7A00] to-[#D4AF37] text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.01] transition-all duration-300">
                    Send Message 📨
                  </button>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-center text-xs text-gray-500 mb-3">Or reach us directly</p>
                  <div className="flex justify-center gap-3">
                    <a href="https://wa.me/919958004034" target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3.5 py-2 bg-green-500 text-white text-xs font-semibold rounded-lg hover:bg-green-600 transition-colors">
                      💬 WhatsApp
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                      📘 Facebook
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3.5 py-2 bg-red-600 text-white text-xs font-semibold rounded-lg hover:bg-red-700 transition-colors">
                      ▶ YouTube
                    </a>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
