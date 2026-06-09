import React, { useState } from 'react';
import {
  MapPin,
  TrendingUp,
  Clock,
  Flame,
  Utensils,
  GraduationCap,
  Plane,
  Award,
  Map,
  ChevronRight,
  Activity,
  Trees,
  HeartPulse,
  Building2,
  Sparkles
} from 'lucide-react';
import { NEIGHBORHOOD_GUIDE } from '../data';

interface NeighborhoodGuideProps {
  onBrowseListings: (neighborhoodFilter: string) => void;
  onViewMap?: () => void;
}

export default function NeighborhoodGuide({ onBrowseListings, onViewMap }: NeighborhoodGuideProps) {
  const g = NEIGHBORHOOD_GUIDE;
  const [activeChartSource, setActiveChartSource] = useState<'apartments' | 'villas'>('apartments');

  // Chart values mockup
  const apartmentPriceData = [4.1, 5.2, 4.8, 6.2, 7.8, 8.4];
  const villaPriceData = [6.8, 7.4, 7.1, 8.5, 9.2, 10.5];
  const currentChartData = activeChartSource === 'apartments' ? apartmentPriceData : villaPriceData;

  return (
    <div className="w-full flex flex-col gap-16 font-sans">
      {/* Hero Section: Editorial Header */}
      <section className="relative w-full h-[60vh] min-h-[440px] max-h-[700px] flex items-end pb-12 rounded-3xl overflow-hidden shadow-md">
        <div className="absolute inset-0 z-0">
          <img
            alt="Malviya Nagar Streetscape"
            className="w-full h-full object-cover object-center"
            src={g.kulish_image || "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80"}
            referrerPolicy="no-referrer"
          />
          {/* Scrim for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#191b23]/90 via-[#191b23]/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-[9px] bg-white/20 text-white px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/30 uppercase tracking-widest font-bold">
                Neighborhood Guide
              </span>
              <span className="text-xs text-white/95 flex items-center gap-1 font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#004ac6]" />
                Jaipur, Rajasthan
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
              {g.name}
            </h1>
            <p className="text-base md:text-lg text-white/90 font-medium leading-relaxed">
              {g.description}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats Bento */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E2E8F0] p-6 rounded-2xl flex flex-col justify-center items-center text-center shadow-xs hover:shadow-md transition-all">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#004ac6] mb-3">
            <TrendingUp className="w-6 h-6 stroke-1.75" />
          </div>
          <span className="font-extrabold text-2xl text-slate-900">{g.stats.rentPerSqFt}</span>
          <span className="text-xs text-[#6B7280] font-semibold mt-1">Avg. Price / Sq.Ft</span>
        </div>
        <div className="bg-white border border-[#E2E8F0] p-6 rounded-2xl flex flex-col justify-center items-center text-center shadow-xs hover:shadow-md transition-all">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-3">
            <Trees className="w-6 h-6 stroke-1.75" />
          </div>
          <span className="font-extrabold text-2xl text-slate-900">{g.stats.majorParks}</span>
          <span className="text-xs text-[#6B7280] font-semibold mt-1">Major Parks</span>
        </div>
        <div className="bg-white border border-[#E2E8F0] p-6 rounded-2xl flex flex-col justify-center items-center text-center shadow-xs hover:shadow-md transition-all">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-3">
            <GraduationCap className="w-6 h-6 stroke-1.75" />
          </div>
          <span className="font-extrabold text-2xl text-slate-900">{g.stats.schools}</span>
          <span className="text-xs text-[#6B7280] font-semibold mt-1">School District</span>
        </div>
        <div className="bg-white border border-[#E2E8F0] p-6 rounded-2xl flex flex-col justify-center items-center text-center shadow-xs hover:shadow-md transition-all">
          <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-3">
            <Plane className="w-6 h-6 stroke-1.75" />
          </div>
          <span className="font-extrabold text-2xl text-slate-900">{g.stats.airportTime}</span>
          <span className="text-xs text-[#6B7280] font-semibold mt-1">To Airport</span>
        </div>
      </section>

      {/* Lifestyle & Narrative */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 flex flex-col gap-5 pr-2">
          <h2 className="text-3xl font-extrabold text-[#1a1a1a] tracking-tight">{g.narrativeTitle}</h2>
          <p className="text-sm text-[#4B5563] leading-relaxed">
            {g.narrativeText1}
          </p>
          <p className="text-sm text-[#4B5563] leading-relaxed">
            {g.narrativeText2}
          </p>
        </div>
        <div className="lg:col-span-7 h-[360px] md:h-[420px] bg-slate-100 rounded-2xl relative overflow-hidden group border border-slate-200 shadow-sm">
          <img
            alt="Smriti Van Park Landscape"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
            src={g.kulish_image}
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
            <span className="font-bold text-white text-base block">Kulish Smriti Van</span>
            <span className="text-[#E2E8F0] text-xs font-medium">A sprawling biodiversity park just moments away.</span>
          </div>
        </div>
      </section>

      {/* Market Insights */}
      <section className="bg-[#F8FAFC] p-6 md:p-8 rounded-2xl border border-[#E2E8F0]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1a1a1a]">Market Insights</h2>
            <p className="text-xs text-[#6B7280] mt-1">Property value trends over the last 12 months</p>
          </div>
          
          <div className="flex items-center gap-1.5 bg-white p-1 rounded-full border border-slate-200 shadow-sm">
            <button
              onClick={() => setActiveChartSource('apartments')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold gap-1 flex items-center transition-all cursor-pointer ${
                activeChartSource === 'apartments'
                  ? 'bg-[#004ac6] text-white'
                  : 'text-slate-500 hover:text-slate-900 bg-white'
              }`}
            >
              <span className="w-2.5 h-2.5 bg-sky-300 rounded-full inline-block"></span>
              Apartments
            </button>
            <button
              onClick={() => setActiveChartSource('villas')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold gap-1 flex items-center transition-all cursor-pointer ${
                activeChartSource === 'villas'
                  ? 'bg-[#004ac6] text-white'
                  : 'text-slate-500 hover:text-slate-900 bg-white'
              }`}
            >
              <span className="w-2.5 h-2.5 bg-emerald-300 rounded-full inline-block"></span>
              Villas
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Graph visual representation */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 h-[320px] flex flex-col justify-between relative shadow-sm overflow-hidden">
            {/* Graph Header explaining value */}
            <div className="flex justify-between items-center bg-slate-50 border-b border-slate-100 -m-6 p-4 mb-6 font-sans text-xs font-semibold">
              <span className="text-slate-500 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#004ac6]" />
                Historical Performance Index
              </span>
              <span className="text-[#004ac6] font-bold">
                {activeChartSource === 'apartments' ? 'Avg. ₹12.5k / Sq.Ft' : 'Avg. ₹18.5k / Sq.Ft'}
              </span>
            </div>

            <div className="flex-1 relative flex items-end">
              {/* Y-Axis Guideline Metrics on the left */}
              <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[#9CA3AF] text-[9px] font-bold font-mono pointer-events-none w-10">
                <span>₹16k</span>
                <span>₹12k</span>
                <span>₹8k</span>
                <span>₹4k</span>
              </div>

              {/* Grid background lines */}
              <div className="absolute left-10 right-0 top-0 border-t border-dashed border-slate-100 pointer-events-none"></div>
              <div className="absolute left-10 right-0 top-1/3 border-t border-dashed border-slate-100 pointer-events-none"></div>
              <div className="absolute left-10 right-0 top-2/3 border-t border-dashed border-slate-100 pointer-events-none"></div>
              <div className="absolute left-10 right-0 bottom-6 border-t border-slate-200 pointer-events-none"></div>

              {/* Price values visual bars. It uses overflow-x-auto so it never bursts on narrow mobile screens */}
              <div className="ml-12 flex-1 flex items-end justify-between h-[180px] pb-1 gap-1.5 overflow-x-auto scrollbar-hide">
                {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map((label, idx) => {
                  const val = currentChartData[idx] || 5;
                  // Max out the scale beautifully around 12-16
                  const heightPct = (val / 14) * 100;
                  return (
                    <div key={label} className="flex-1 min-w-[34px] max-w-[56px] flex flex-col items-center gap-2 group cursor-pointer relative justify-end h-full">
                      {/* Hover Tooltip display showing actual rate */}
                      <div className="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] font-bold font-mono px-2.5 py-1 rounded-lg shadow-md pointer-events-none whitespace-nowrap z-20">
                        ₹{val}k / sqft
                      </div>
                      
                      {/* Bar filled element */}
                      <div className="w-full bg-slate-50 border border-slate-100 rounded-lg h-32 flex items-end relative overflow-hidden shadow-xs">
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-t-md transition-all duration-500 shadow-xs ${
                            activeChartSource === 'apartments'
                              ? 'bg-gradient-to-t from-blue-600 to-blue-400'
                              : 'bg-gradient-to-t from-emerald-600 to-emerald-400'
                          }`}
                        ></div>
                      </div>
                      
                      {/* Month label */}
                      <span className="text-[10px] font-bold text-slate-400 font-mono">{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Stat panel details */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider block mb-0.5">
                  Year over Year
                </span>
                <span className="text-xl font-extrabold text-slate-900">+8.4%</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#f3f3fe] flex items-center justify-center text-[#004ac6]">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider block mb-0.5">
                  Avg. Days on Market
                </span>
                <span className="text-xl font-extrabold text-slate-900">42 Days</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#f3f3fe] flex items-center justify-center text-[#004ac6]">
                <Clock className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider block mb-0.5">
                  Buyer Demand
                </span>
                <span className="text-xl font-extrabold text-slate-900">High</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                <Flame className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities & School listings */}
      <section className="flex flex-col gap-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Everything You Need, Close to Home</h2>
          <p className="text-xs text-[#6B7280] mt-1.5 font-medium">
            Malviya Nagar boasts deep civic infrastructure, providing a frictionless urban experience for high-net-worth families.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* World trade cafe block */}
          <div className="lg:col-span-8 h-[360px] bg-slate-950 rounded-2xl relative overflow-hidden group shadow-sm">
            <img
              alt="High-end local cafe"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-102 transition-transform duration-500"
              src={g.retail_image}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#191b23] via-[#1a1a1a]/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <div className="flex items-center gap-1 text-white mb-2.5">
                <Utensils className="w-4 h-4 text-orange-400 fill-orange-400" />
                <span className="text-[9px] font-bold uppercase tracking-wider">Dining &amp; Retail</span>
              </div>
              <h3 className="font-bold text-xl text-white mb-1">World Trade Park Area</h3>
              <p className="text-xs text-white/80 max-w-md font-medium leading-relaxed">
                Premium cafes and luxury retail flagships form the core culinary corridor just moments from major residential sectors.
              </p>
            </div>
          </div>

          {/* School list bento */}
          <div className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 text-[#004ac6] mb-6">
                <GraduationCap className="w-5 h-5 text-[#004ac6]" />
                <span className="font-bold text-sm tracking-wider uppercase">Top-Rated Schools</span>
              </div>

              <div className="flex flex-col gap-4">
                {g.schools.map((school) => (
                  <div key={school.name} className="flex gap-4 items-start border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                    <div className="w-10 h-10 bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl flex items-center justify-center shrink-0">
                      <span className="font-bold text-xs text-[#0F766E] font-sans">{school.grade}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-800">{school.name}</h4>
                      <p className="text-[10px] text-[#6B7280] font-medium mt-0.5">
                        {school.board} • {school.grades}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="text-[#004ac6] hover:underline font-bold text-xs flex items-center gap-1.5 transition-all mt-6 cursor-pointer select-none">
              View full district report
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Connectivity and Wellness list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 hover-lift flex gap-4 items-start shadow-sm hover:shadow-md transition-all">
            <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600 shrink-0">
              <HeartPulse className="w-6 h-6 stroke-1.75" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-1">Premier Healthcare Facilities</h3>
              <p className="text-xs text-[#6B7280] leading-relaxed font-semibold">
                Direct street coordinates place residents within 5 minutes of Fortis Multi-specialty Hospital and advanced cardiac consult structures.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 hover-lift flex gap-4 items-start shadow-sm hover:shadow-md transition-all">
            <div className="p-3 bg-sky-50 border border-sky-100 rounded-xl text-sky-600 shrink-0">
              <Plane className="w-6 h-6 stroke-1.75" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#1A1A1A] mb-1">Unmatched Transit Connectivity</h3>
              <p className="text-xs text-[#6B7280] leading-relaxed font-semibold">
                10 minutes transit to Jaipur International Airport via the sleek, signal-free JLN Marg highway artery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Styled vector dynamic map mockup */}
      <section className="h-[360px] w-full rounded-2xl overflow-hidden border border-[#E2E8F0] relative shadow-sm">
        <img
          alt="Jaipur vector roadmap visualizer representation"
          className="w-full h-full object-cover grayscale opacity-55"
          src={g.map_image}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#E6F4F1]/30 mix-blend-multiply"></div>
        {/* Map target pins */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-12 h-12 bg-[#004ac6] text-white rounded-full flex items-center justify-center shadow-lg relative cursor-pointer animate-bounce">
            <Building2 className="w-5 h-5 text-white" />
            {/* pulse ring */}
            <div className="absolute inset-0 rounded-full border-4 border-[#004ac6] animate-pulse-ring"></div>
          </div>
          <div className="bg-white px-3.5 py-1.5 rounded-xl shadow-md border border-[#E2E8F0] mt-2 whitespace-nowrap">
            <span className="font-bold text-xs text-[#1A1A1A]">Malviya Nagar Core</span>
          </div>
        </div>

        <button
          onClick={onViewMap}
          className="absolute bottom-6 right-6 bg-white border border-[#E2E8F0] px-4 py-2 rounded-xl shadow-sm font-bold text-xs text-slate-800 hover:bg-slate-50 flex items-center gap-2 cursor-pointer select-none"
        >
          <Map className="w-4 h-4 text-[#004ac6]" />
          Open Real-time GIS Maps
        </button>
      </section>

      {/* Bottom CTA container */}
      <section className="bg-[#312E81] text-white p-8 md:p-12 rounded-3xl text-center flex flex-col items-center justify-center py-16 relative overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#004ac6]/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-extrabold mb-3 tracking-tight">Find Your Next Home in Malviya Nagar</h2>
          <p className="text-xs text-white/80 mb-8 font-medium max-w-md mx-auto leading-relaxed">
            Explore our select catalogue of luxury flats, independent brick floors, and stately villas currently available in this premium neighborhood.
          </p>

          <button
            onClick={() => onBrowseListings('Jaipur')}
            className="bg-[#004ac6] hover:bg-[#003ea8] hover:shadow transition-all text-white font-bold text-xs h-12 px-8 rounded-xl cursor-pointer"
          >
            Browse Malviya Nagar Listings Now
          </button>
        </div>
      </section>
    </div>
  );
}
