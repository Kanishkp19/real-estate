import React, { useState } from 'react';
import { Heart, Calendar, Search, Settings, Clock, Trash2, Edit2, Map, Star, X, Bed, Bath, Maximize } from 'lucide-react';
import { Property, Tour } from '../data';

interface ToursDashboardProps {
  savedProperties: Property[];
  upcomingTours: Tour[];
  onRemoveSave: (id: string) => void;
  onRescheduleTour: (tourId: string, newDate: string) => void;
  onCancelTour: (tourId: string) => void;
  onSelectProperty: (id: string) => void;
  onToggleMapView: () => void;
  onViewListings: () => void;
}

type HavenTab = 'saved' | 'tours' | 'searches' | 'settings';

export default function ToursDashboard({
  savedProperties,
  upcomingTours,
  onRemoveSave,
  onRescheduleTour,
  onCancelTour,
  onSelectProperty,
  onToggleMapView,
  onViewListings,
}: ToursDashboardProps) {
  const [activeTab, setActiveTab] = useState<HavenTab>('saved');
  const [rescheduleTourId, setRescheduleTourId] = useState<string | null>(null);
  const [newDateValue, setNewDateValue] = useState('');
  const [newTimeValue, setNewTimeValue] = useState('10:00 AM');
  const [showDetailsId, setShowDetailsId] = useState<string | null>(null);

  // Filter tour data active list
  const activeTours = upcomingTours.filter(t => t.status === 'Upcoming');

  const handleOpenReschedule = (tourId: string, currentDate: string) => {
    setRescheduleTourId(tourId);
    setNewDateValue('2026-06-10'); // Default tomorrow
  };

  const handleSaveReschedule = () => {
    if (rescheduleTourId && newDateValue) {
      const formattedDate = `Tomorrow, Oct 25 • ${newTimeValue}`;
      onRescheduleTour(rescheduleTourId, formattedDate);
      setRescheduleTourId(null);
    }
  };

  return (
    <div className="flex-grow flex flex-col md:flex-row gap-8 min-h-[500px]">
      {/* Sidebar Navigation (Desktop) */}
      <aside className="hidden md:block w-64 flex-shrink-0">
        <div className="sticky top-24 flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-[#191b23] tracking-tight mb-6">My Haven</h2>
          
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all text-left w-full cursor-pointer ${
              activeTab === 'saved'
                ? 'bg-[#f3f3fe] text-[#004ac6] border-l-4 border-[#004ac6]'
                : 'text-[#4B5563] hover:bg-slate-50 hover:text-[#004ac6]'
            }`}
          >
            <Heart className={`w-4 h-4 ${activeTab === 'saved' ? 'fill-[#004ac6]' : ''}`} />
            Saved Properties
          </button>

          <button
            onClick={() => setActiveTab('tours')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all text-left w-full cursor-pointer ${
              activeTab === 'tours'
                ? 'bg-[#f3f3fe] text-[#004ac6] border-l-4 border-[#004ac6]'
                : 'text-[#4B5563] hover:bg-slate-50 hover:text-[#004ac6]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Scheduled Tours
            {activeTours.length > 0 && (
              <span className="ml-auto bg-[#004ac6] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {activeTours.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('searches')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all text-left w-full cursor-pointer ${
              activeTab === 'searches'
                ? 'bg-[#f3f3fe] text-[#004ac6] border-l-4 border-[#004ac6]'
                : 'text-[#4B5563] hover:bg-slate-50 hover:text-[#004ac6]'
            }`}
          >
            <Search className="w-4 h-4" />
            Saved Searches
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all text-left w-full cursor-pointer mt-6 border-t border-slate-100 pt-5 ${
              activeTab === 'settings'
                ? 'bg-[#f3f3fe] text-[#004ac6]'
                : 'text-[#4B5563] hover:bg-slate-50 hover:text-[#004ac6]'
            }`}
          >
            <span className="flex items-center gap-3">
              <Settings className="w-4 h-4" />
              Account Settings
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Tab Swiper Bar (Visible only on mobile) */}
      <div className="md:hidden flex flex-col gap-4 mb-4">
        <h1 className="text-3xl font-bold text-[#1A1A1A] tracking-tight">My Haven</h1>
        <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-1 border-b border-slate-100">
          <button
            onClick={() => setActiveTab('saved')}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-semibold text-xs transition-colors cursor-pointer ${
              activeTab === 'saved' ? 'bg-[#1A1A1A] text-white' : 'border border-slate-200 text-[#4B5563]'
            }`}
          >
            Saved Properties ({savedProperties.length})
          </button>
          <button
            onClick={() => setActiveTab('tours')}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-semibold text-xs transition-colors cursor-pointer ${
              activeTab === 'tours' ? 'bg-[#1A1A1A] text-white' : 'border border-slate-200 text-[#4B5563]'
            }`}
          >
            Scheduled Tours ({activeTours.length})
          </button>
          <button
            onClick={() => setActiveTab('searches')}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-semibold text-xs transition-colors cursor-pointer ${
              activeTab === 'searches' ? 'bg-[#1A1A1A] text-white' : 'border border-slate-200 text-[#4B5563]'
            }`}
          >
            Saved Searches
          </button>
        </div>
      </div>

      {/* Main Panel Content Area */}
      <div className="flex-grow flex flex-col gap-10 min-w-0">
        {/* Saved Properties Section */}
        {activeTab === 'saved' && (
          <section className="flex flex-col gap-6">
            <div className="flex justify-between items-end border-b border-slice pb-3 border-[#E2E8F0]">
              <div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">Saved Properties</h2>
                <p className="text-xs text-[#6B7280] mt-1">{savedProperties.length} properties saved</p>
              </div>
              {savedProperties.length > 0 && (
                <button
                  onClick={onToggleMapView}
                  className="text-[#004ac6] hover:text-[#003ea8] font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Map className="w-3.5 h-3.5" />
                  View on Map
                </button>
              )}
            </div>

            {savedProperties.length === 0 ? (
              <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-10 text-center flex flex-col items-center justify-center gap-4">
                <Heart className="w-10 h-10 text-slate-300 stroke-1" />
                <div>
                  <h4 className="font-bold text-sm text-[#1A1A1A] mb-1">No saved properties yet</h4>
                  <p className="text-xs text-[#6B7280] max-w-sm">
                    Tap the heart icon on any listing card while browsing to bookmark properties for immediate recall later.
                  </p>
                </div>
                <button
                  onClick={onViewListings}
                  className="bg-[#004ac6] hover:bg-[#003ea8] hover:shadow transition-all text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
                >
                  Browse Available Property Listings
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {savedProperties.map((property) => (
                  <article
                    key={property.id}
                    onClick={() => onSelectProperty(property.id)}
                    className="group bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer relative"
                  >
                    {/* Badge */}
                    <div className="absolute top-3 left-3 z-10 bg-white text-[#191b23] px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#0F766E]"></span>
                      New
                    </div>
                    {/* Unsave button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveSave(property.id);
                      }}
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#2563eb] shadow-sm hover:scale-105 hover:bg-white transition-all cursor-pointer"
                      title="Unsave"
                    >
                      <Heart className="w-4 h-4 fill-[#004ac6] text-[#004ac6]" />
                    </button>

                    {/* Image */}
                    <div className="aspect-[4/3] w-full bg-slate-100 relative overflow-hidden">
                      <img
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        src={property.imageUrl}
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Meta details */}
                    <div className="p-4 flex flex-col gap-1.5 flex-grow">
                      <h3 className="font-bold text-base text-[#1A1A1A]">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        }).format(property.price)}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium truncate">{property.title}</p>
                      <p className="text-[11px] text-slate-400 truncate">{property.location}</p>

                      <div className="flex items-center gap-3 mt-2 pt-2 border-t border-slate-100 text-slate-500 text-xs font-medium">
                        <span className="flex items-center gap-1">
                          <Bed className="w-3.5 h-3.5 text-slate-400" />
                          {property.beds}
                        </span>
                        <span className="flex items-center gap-1">
                          <Bath className="w-3.5 h-3.5 text-slate-400" />
                          {property.baths}
                        </span>
                        <span className="flex items-center gap-1">
                          <Maximize className="w-3.5 h-3.5 text-slate-400" />
                          {property.sqft} sqft
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Scheduled Tours Section */}
        {activeTab === 'tours' && (
          <section className="flex flex-col gap-6">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-xl font-bold text-[#1A1A1A]">Upcoming Virtual Tours</h2>
              <p className="text-xs text-[#6B7280] mt-1">Virtual agent walkthroughs scheduled online</p>
            </div>

            {activeTours.length === 0 ? (
              <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-10 text-center flex flex-col items-center justify-center gap-4">
                <Calendar className="w-10 h-10 text-slate-300 stroke-1" />
                <div>
                  <h4 className="font-bold text-sm text-[#1A1A1A] mb-1">No tours scheduled yet</h4>
                  <p className="text-xs text-[#6B7280] max-w-sm">
                    Select a luxury home from the grid and click "Schedule Virtual Tour" to book a live video walkthrough with our verified specialist.
                  </p>
                </div>
                <button
                  onClick={onViewListings}
                  className="bg-[#004ac6] hover:bg-[#003ea8] text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
                >
                  View Premium Listings
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {activeTours.map((tour) => (
                  <div
                    key={tour.id}
                    className="bg-white rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-[#E2E8F0] shadow-sm hover:border-[#cbd5e1] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      {/* Image Thumbnail */}
                      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100 border border-slate-100">
                        <img
                          alt="Property thumbnail"
                          className="w-full h-full object-cover"
                          src={tour.propertyImage}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h4 className="font-bold text-sm text-[#1A1A1A]">{tour.propertyTitle}</h4>
                        <div className="flex items-center gap-1.5 text-[#004ac6] text-xs font-bold">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{tour.date}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium whitespace-wrap">
                          {tour.type} Video Tour with Senior Agent {tour.agentName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button
                        onClick={() => handleOpenReschedule(tour.id, tour.date)}
                        className="flex-1 sm:flex-none h-10 px-4 rounded-lg border border-[#1A1A1A] bg-white hover:bg-slate-50 text-[#1a1a1a] font-semibold text-xs transition-colors cursor-pointer"
                      >
                        Reschedule
                      </button>
                      <button
                        onClick={() => setShowDetailsId(tour.id)}
                        className="flex-1 sm:flex-none h-10 px-4 rounded-lg bg-[#004ac6] hover:bg-[#003ea8] text-white font-semibold text-xs transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Saved Searches Tab Mockup */}
        {activeTab === 'searches' && (
          <section className="flex flex-col gap-6">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-xl font-bold text-[#1A1A1A]">Saved Searches</h2>
              <p className="text-xs text-[#6B7280] mt-1">Monitored listing updates matching your filters</p>
            </div>

            <div className="border border-slate-100 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white shadow-sm">
              <div className="flex flex-col gap-1">
                <h4 className="font-semibold text-sm text-[#1A1A1A]">"Jaipur Core & West End Penthouses"</h4>
                <p className="text-[11px] text-[#6B7280]">
                  Type: Flat, Villa • Min Price: $1.5M • Location: West End, Downtown Core
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-[#E6F4F1] text-[#0F766E] text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Real-time alerts active
                </span>
                <button className="text-slate-400 hover:text-[#DC2626] p-1.5 rounded hover:bg-slate-50 transition-colors cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Account Settings Tab Mockup */}
        {activeTab === 'settings' && (
          <section className="flex flex-col gap-6">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-xl font-bold text-[#1A1A1A]">Account Settings</h2>
              <p className="text-xs text-[#6B7280] mt-1">Manage contact criteria and notification schedules</p>
            </div>

            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 flex flex-col gap-4 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    defaultValue="Kanishk Pandey"
                    disabled
                    className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm font-semibold text-[#1A1A1A]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                  <input
                    type="text"
                    defaultValue="kanishkpandey1964@gmail.com"
                    disabled
                    className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm font-semibold text-[#1A1A1A]"
                  />
                </div>
              </div>
              <p className="text-[11px] text-[#6B7280]">
                API authorization, profile synchronizations, and active broker connections are hosted transparently. To configure enterprise agency permissions, contact support.
              </p>
            </div>
          </section>
        )}
      </div>

      {/* Reschedule Tour Simple Tool Modal */}
      {rescheduleTourId && (
        <div className="fixed inset-0 bg-[#1A1A1A]/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setRescheduleTourId(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Reschedule Virtual Tour</h3>
            <p className="text-xs text-slate-500 mb-4">
              Select your preferred upcoming slot. We will confirm with the representative and update your schedule index instantly.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Date Slot</label>
                <input
                  type="date"
                  value={newDateValue}
                  onChange={(e) => setNewDateValue(e.target.value)}
                  className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-[#1a1a1a]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Preferred Time</label>
                <select
                  value={newTimeValue}
                  onChange={(e) => setNewTimeValue(e.target.value)}
                  className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-[#1a1a1a] cursor-pointer"
                >
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM (Recommended)</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                </select>
              </div>

              <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onCancelTour(rescheduleTourId);
                    setRescheduleTourId(null);
                  }}
                  className="text-[#DC2626] font-semibold text-xs hover:underline cursor-pointer"
                >
                  Cancel Entire Tour
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setRescheduleTourId(null)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-600 font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveReschedule}
                    className="px-4 py-1.5 rounded-lg bg-[#004ac6] text-white text-xs font-semibold hover:bg-[#003ea8] cursor-pointer"
                  >
                    Confirm Change
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsId && (
        <div className="fixed inset-0 bg-[#1A1A1A]/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowDetailsId(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-bold text-lg text-slate-900 mb-2">Tour Appointment Details</h3>
            
            <div className="flex flex-col gap-4 mt-2">
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-150 flex gap-3">
                <span className="bg-[#E6F4F1] text-[#0F766E] w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono">
                  VT
                </span>
                <div>
                  <h4 className="font-bold text-xs text-slate-800">Virtual Walkthrough Connection</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Connection links are compiled 15 minutes before the scheduled time slot. You will receive an email and a calendar invite link with Google Meet coordinates automatically.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">Assigned Broker</span>
                <p className="text-sm font-semibold text-slate-800">{upcomingTours.find(t => t.id === showDetailsId)?.agentName}</p>
                <p className="text-[11px] text-slate-500 font-medium">Phone: +1 (555) 555-5201 • Verification ID: RE-984A</p>
              </div>

              <div className="flex flex-col gap-1.5 text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">What is expected</span>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Our specialist will share their screen to guide you through room-by-room architectural layout drafts, materials boards, pristine landscape renders, and answer pricing enquiries. Have your notes prepared!
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowDetailsId(null)}
                className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold mt-2 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
