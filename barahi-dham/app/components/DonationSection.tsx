"use client";
import { useEffect, useRef, useState } from "react";

const donationTypes = [
  { icon: "🛕", title: "Temple Construction Fund", desc: "Directly contribute to building the 551-ft Maa Durga Temple", highlight: true },
  { icon: "🍱", title: "Bhandara Service", desc: "Sponsor free meals for pilgrims and devotees", highlight: false },
  { icon: "🎪", title: "Religious Programs", desc: "Fund pujas, yagnas, kirtans and cultural events", highlight: false },
  { icon: "🌟", title: "General Donation", desc: "Support overall development of Barahi Dham", highlight: false },
];

const amounts = [501, 1001, 2100, 5100, 11000, 21000];

export default function DonationSection() {
  const [visible, setVisible] = useState(false);
  const [selectedType, setSelectedType] = useState(0);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [progressVisible, setProgressVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const raised = 8750000;
  const goal = 25000000;
  const progress = Math.round((raised / goal) * 100);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setProgressVisible(true); },
      { threshold: 0.3 }
    );
    if (progressRef.current) observer.observe(progressRef.current);
    return () => observer.disconnect();
  }, []);

  const handleDonate = () => {
    const amt = selectedAmount || parseInt(customAmount) || 0;
    if (amt < 1) return alert("Please select or enter an amount.");
    alert(`Thank you for your generous donation of ₹${amt.toLocaleString()}!\n\nFor UPI payment:\nUPI ID: barahidham@upi\n\nFor bank transfer:\nBank: SBI\nAccount: 12345678901\nIFSC: SBIN0001234`);
  };

  return (
    <section id="donation" ref={ref} className="py-12 lg:py-16 bg-gradient-to-b from-[#FFF8EC] to-[#fff3e0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-[#FF7A00] text-xs font-semibold tracking-[0.3em] uppercase mb-1.5">Join the Mission</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#7A1F1F] mb-1">Donate & Earn Divine Blessings</h2>
          <div className="divider-ornament"><span className="text-[#D4AF37] text-xl">🙏</span></div>
          <p className="text-gray-600 max-w-xl mx-auto mt-2 text-sm">
            Every contribution, however small, is a sacred brick in the temple of faith.
          </p>
        </div>

        {/* Progress */}
        <div ref={progressRef} className={`max-w-2xl mx-auto mb-8 transition-all duration-900 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="bg-white rounded-xl p-5 shadow-lg border border-[#D4AF37]/20">
            <div className="flex justify-between items-end mb-2">
              <div>
                <p className="text-gray-500 text-xs">Total Raised</p>
                <p className="text-2xl font-bold text-[#FF7A00]">₹{(raised / 100000).toFixed(1)}L</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-xs">Goal</p>
                <p className="text-2xl font-bold text-[#7A1F1F]">₹{(goal / 10000000).toFixed(1)} Cr</p>
              </div>
            </div>
            <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#FF7A00] to-[#D4AF37] rounded-full"
                style={{ width: progressVisible ? `${progress}%` : "0%", transition: "width 2s ease-out" }}
              />
            </div>
            <div className="flex justify-between items-center mt-1.5">
              <p className="text-[#FF7A00] text-xs font-bold">{progress}% Funded</p>
              <p className="text-gray-500 text-xs">₹{((goal - raised) / 100000).toFixed(0)}L remaining</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Donation Types */}
          <div className={`transition-all duration-900 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <h3 className="text-base font-bold text-[#7A1F1F] mb-4">Choose Donation Type</h3>
            <div className="space-y-2.5 mb-6">
              {donationTypes.map((type, i) => (
                <button key={type.title} onClick={() => setSelectedType(i)}
                  className={`w-full text-left p-3.5 rounded-xl border-2 transition-all duration-300 ${selectedType === i ? "border-[#FF7A00] bg-[#FF7A00]/10" : "border-gray-200 bg-white hover:border-[#FF7A00]/50"}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{type.icon}</span>
                    <div className="flex-1">
                      <p className="font-bold text-[#7A1F1F] text-sm">{type.title}</p>
                      <p className="text-gray-600 text-xs">{type.desc}</p>
                    </div>
                    {selectedType === i && <span className="text-[#FF7A00]">✓</span>}
                  </div>
                </button>
              ))}
            </div>

            {/* Payment Details */}
            <div className="bg-gradient-to-br from-[#7A1F1F] to-[#4a1010] rounded-xl p-5 text-white">
              <h4 className="font-bold text-[#D4AF37] mb-3 text-sm flex items-center gap-2"><span>💳</span> Payment Details</h4>
              <div className="space-y-2.5">
                <div className="bg-white/10 rounded-lg p-3">
                  <p className="text-[#D4AF37] text-xs font-semibold mb-0.5">UPI ID</p>
                  <p className="text-white font-mono text-base">barahidham@upi</p>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <p className="text-[#D4AF37] text-xs font-semibold mb-1">Bank Account</p>
                  <div className="text-xs space-y-0.5">
                    <p><span className="text-white/60">Name:</span> <span className="text-white">Barahi Dham Trust</span></p>
                    <p><span className="text-white/60">Bank:</span> <span className="text-white">State Bank of India</span></p>
                    <p><span className="text-white/60">A/C:</span> <span className="text-white font-mono">12345678901</span></p>
                    <p><span className="text-white/60">IFSC:</span> <span className="text-white font-mono">SBIN0001234</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Amount Selection */}
          <div className={`transition-all duration-900 delay-400 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <h3 className="text-base font-bold text-[#7A1F1F] mb-4">Select Amount</h3>
            <div className="grid grid-cols-3 gap-2.5 mb-4">
              {amounts.map((amt) => (
                <button key={amt} onClick={() => { setSelectedAmount(amt); setCustomAmount(""); }}
                  className={`py-2.5 px-2 rounded-xl font-bold text-sm transition-all duration-300 ${selectedAmount === amt ? "bg-[#FF7A00] text-white shadow-lg scale-105" : "bg-white text-[#7A1F1F] border-2 border-gray-200 hover:border-[#FF7A00]"}`}>
                  ₹{amt.toLocaleString()}
                </button>
              ))}
            </div>

            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Or enter custom amount (₹)</label>
              <input type="number" value={customAmount}
                onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                placeholder="Enter amount..."
                className="w-full px-3.5 py-2.5 border-2 border-gray-200 rounded-xl focus:border-[#FF7A00] focus:outline-none text-[#7A1F1F] font-semibold text-sm"
              />
            </div>

            {(selectedAmount || customAmount) && (
              <div className="bg-[#FF7A00]/10 border border-[#FF7A00]/30 rounded-xl p-3.5 mb-4">
                <p className="text-gray-600 text-xs">Donating for:</p>
                <p className="text-[#7A1F1F] font-bold text-sm">{donationTypes[selectedType].title}</p>
                <p className="text-[#FF7A00] text-xl font-bold mt-0.5">
                  ₹{(selectedAmount || parseInt(customAmount) || 0).toLocaleString()}
                </p>
              </div>
            )}

            <button onClick={handleDonate}
              className="w-full py-3.5 bg-gradient-to-r from-[#FF7A00] to-[#D4AF37] text-white font-bold text-base rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
              🙏 Donate Now & Get Blessings
            </button>

            <p className="text-center text-gray-500 text-xs mt-3">
              All donations eligible for 80G tax exemption • <span className="text-[#FF7A00]">Digital receipt provided</span>
            </p>

            <a href="https://wa.me/919958004034?text=I%20want%20to%20donate%20to%20Barahi%20Dham"
              target="_blank" rel="noopener noreferrer"
              className="mt-3 w-full flex items-center justify-center gap-2 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors text-sm">
              <span className="text-lg">💬</span> Donate via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
