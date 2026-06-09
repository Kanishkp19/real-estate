import React from 'react';

interface AgentProfileProps {
  onScheduleConsultation: () => void;
  onContactAgent: () => void;
}

export default function AgentProfile({ onScheduleConsultation, onContactAgent }: AgentProfileProps) {
  return (
    <aside className="w-full lg:w-[320px] xl:w-[360px] flex-shrink-0 flex flex-col gap-6">
      {/* Agent Card */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col gap-5 shadow-sm">
        {/* Headshot & Verified Badge */}
        <div className="flex items-start gap-4">
          <div className="relative">
            <img
              alt="Vikram Sharma Headshot"
              className="w-24 h-24 rounded-full object-cover border-2 border-[#f3f3fe]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZs3a30ye5Ejo8PbKVYukZfN28oYiou5C7NfasMJGQfAgyovKRhgKv209FBbdSbyY76ezBxYZHC6K4A9BFGFdSWPRtLvlGXeisqBMW4mYTkFCgzZ0_MEN3Zk1WTT6ototfkjdqemJGxphJh74RYEVto--4Qw4HAYOFsqq7qyCzcHvgaJL_y320pNE70Nn2pH-C2cmHUa-4-fzkAJkoiR9-Fxj6ArXyGEzS_6uXnXJe_J7-XEgJRReNWd5fOVGb-Ilqaq8vIQ7l_C2B"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col gap-1 pt-1">
            <h1 className="font-bold text-xl text-[#1A1A1A] leading-tight">Vikram Sharma</h1>
            <p className="text-xs text-[#6B7280] font-medium">Senior Luxury Specialist</p>
            <div className="inline-flex items-center gap-1 bg-[#f3f3fe] text-[#2563eb] px-2.5 py-1 rounded-full mt-1 self-start">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span className="text-[11px] font-semibold tracking-wider">RERA Verified</span>
            </div>
          </div>
        </div>

        {/* Stats Table */}
        <div className="flex justify-between border-y border-[#E2E8F0] py-4 my-1">
          <div className="flex flex-col text-center w-1/3">
            <span className="font-bold text-lg text-[#1A1A1A]">12+</span>
            <span className="text-[11px] text-[#6B7280] font-medium">Years Exp.</span>
          </div>
          <div className="flex flex-col text-center w-1/3 border-x border-[#E2E8F0]">
            <span className="font-bold text-lg text-[#1A1A1A]">45</span>
            <span className="text-[11px] text-[#6B7280] font-medium">Listings</span>
          </div>
          <div className="flex flex-col text-center w-1/3">
            <span className="font-bold text-lg text-[#1A1A1A]">4.9</span>
            <span className="text-[11px] text-[#6B7280] font-medium">Rating</span>
          </div>
        </div>

        {/* Bio */}
        <div className="text-sm text-[#4B5563] leading-relaxed">
          Specializing in ultra-premium properties across the metropolitan area, Vikram brings over a decade of nuanced market expertise. His approach is client-first, ensuring absolute discretion and tailored strategies for high-net-worth individuals navigating complex real estate portfolios.
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2.5 mt-2">
          <button
            onClick={onScheduleConsultation}
            className="w-full bg-[#004ac6] hover:bg-[#003ea8] text-white font-semibold text-sm h-11 rounded-lg flex items-center justify-center transition-all cursor-pointer active:scale-[0.98]"
          >
            Schedule a Consultation
          </button>
          <button
            onClick={onContactAgent}
            className="w-full bg-white border border-[#1A1A1A] hover:bg-[#F8FAFC] text-[#1A1A1A] font-semibold text-sm h-11 rounded-lg flex items-center justify-center transition-all cursor-pointer active:scale-[0.98]"
          >
            Contact Agent
          </button>
        </div>
      </div>

      {/* Areas Served Component */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
        <h3 className="font-semibold text-sm text-[#1A1A1A] uppercase tracking-wider">Areas of Expertise</h3>
        <div className="flex flex-wrap gap-2">
          {['Downtown Core', 'Financial District', 'Marina Bay', 'West End Estates'].map((area) => (
            <span
              key={area}
              className="px-3 py-1 bg-[#F1F5F9] border border-[#E2E8F0] rounded-full text-xs font-medium text-[#475569]"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
