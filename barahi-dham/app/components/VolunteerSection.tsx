"use client";
import { useEffect, useRef, useState } from "react";

const skillOptions = ["Construction & Engineering", "Teaching & Education", "Medical & Healthcare", "IT & Technology", "Photography & Media", "Event Management", "Security & Logistics", "Other"];

export default function VolunteerSection() {
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: "", mobile: "", email: "", city: "", state: "", skill: "", availability: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.mobile || !form.city) { alert("Please fill in required fields."); return; }
    setSubmitted(true);
  };

  return (
    <section id="volunteer" ref={ref} className="py-12 lg:py-16 bg-gradient-to-b from-[#FFF8EC] to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#FF7A00] text-xs font-semibold tracking-[0.3em] uppercase mb-1.5">Seva Opportunity</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#7A1F1F] mb-1">Volunteer Registration</h2>
          <div className="divider-ornament"><span className="text-[#D4AF37] text-xl">🤝</span></div>
          <p className="text-gray-600 max-w-xl mx-auto mt-2 text-sm">Join thousands of dedicated volunteers making the Barahi Dham dream a reality.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Info Panel */}
          <div className={`lg:col-span-2 transition-all duration-900 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="bg-gradient-to-br from-[#7A1F1F] to-[#4a1010] rounded-xl p-6 text-white sticky top-20">
              <h3 className="text-base font-bold text-[#D4AF37] mb-4">Why Volunteer?</h3>
              <div className="space-y-3.5">
                {[
                  { icon: "🕉️", title: "Spiritual Merit", desc: "Earn divine blessings through dedicated service" },
                  { icon: "🤝", title: "Community Bond", desc: "Connect with like-minded devotees nationwide" },
                  { icon: "🏆", title: "Recognition", desc: "Be honoured as a founding volunteer of Barahi Dham" },
                  { icon: "📜", title: "Certificate", desc: "Receive official volunteer certificate of service" },
                ].map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-[#D4AF37] text-sm">{item.title}</p>
                      <p className="text-white/70 text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 p-3 bg-white/10 rounded-lg">
                <p className="text-[#D4AF37] text-xs font-semibold mb-1">Contact for Volunteering</p>
                <p className="text-white text-xs">📞 +91 99580 04034</p>
                <p className="text-white text-xs">📧 volunteer@barahidham.org</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className={`lg:col-span-3 transition-all duration-900 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            {submitted ? (
              <div className="text-center py-16 px-6 bg-white rounded-xl shadow-lg border border-[#D4AF37]/20">
                <div className="text-5xl mb-4">🙏</div>
                <h3 className="text-xl font-bold text-[#7A1F1F] mb-2">Jai Maa Barahi!</h3>
                <p className="text-gray-600 mb-2">Thank you for registering, <strong>{form.name}</strong>!</p>
                <p className="text-gray-500 text-sm">Our team will contact you at <strong className="text-[#FF7A00]">{form.mobile}</strong> within 48 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: "", mobile: "", email: "", city: "", state: "", skill: "", availability: "", message: "" }); }}
                  className="mt-5 px-6 py-2 bg-[#FF7A00] text-white rounded-full font-semibold text-sm">
                  Register Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { name: "name", label: "Full Name *", type: "text", placeholder: "Your name", required: true },
                    { name: "mobile", label: "Mobile Number *", type: "tel", placeholder: "+91 98765 43210", required: true },
                    { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com", required: false },
                    { name: "city", label: "City *", type: "text", placeholder: "Your city", required: true },
                    { name: "state", label: "State", type: "text", placeholder: "State", required: false },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-xs font-medium text-gray-700 mb-1">{field.label}</label>
                      <input name={field.name} value={(form as Record<string, string>)[field.name]} onChange={handleChange}
                        required={field.required} type={field.type} placeholder={field.placeholder}
                        className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:border-[#FF7A00] focus:outline-none text-xs"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Skills</label>
                    <select name="skill" value={form.skill} onChange={handleChange}
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:border-[#FF7A00] focus:outline-none text-xs bg-white">
                      <option value="">Select your skill</option>
                      {skillOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-gray-700 mb-1">Availability</label>
                    <select name="availability" value={form.availability} onChange={handleChange}
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:border-[#FF7A00] focus:outline-none text-xs bg-white">
                      <option value="">Select availability</option>
                      <option>Weekends only</option>
                      <option>Weekdays only</option>
                      <option>Full time</option>
                      <option>During festivals & events</option>
                      <option>Online/Remote only</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-gray-700 mb-1">Message (Optional)</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={3}
                      placeholder="Tell us how you'd like to contribute..."
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:border-[#FF7A00] focus:outline-none text-xs resize-none"
                    />
                  </div>
                </div>
                <button type="submit"
                  className="mt-5 w-full py-3.5 bg-gradient-to-r from-[#FF7A00] to-[#D4AF37] text-white font-bold text-base rounded-xl hover:shadow-lg hover:scale-[1.01] transition-all duration-300">
                  🙏 Register as Volunteer
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
