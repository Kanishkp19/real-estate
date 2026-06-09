import React, { useState, useEffect } from 'react';
import {
  Search,
  MapPin,
  Building2,
  Home,
  Plus,
  Phone,
  Mail,
  User,
  Calendar,
  Heart,
  List,
  Map,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Check,
  Tag,
  Clock,
  X,
  SlidersHorizontal,
  ChevronDown,
  Instagram,
  MessageCircle,
} from 'lucide-react';

import {
  INITIAL_PROPERTIES,
  INITIAL_TOURS,
  Property,
  Tour,
} from './data';

import AgentProfile from './components/AgentProfile';
import PropertyCard from './components/PropertyCard';
import ToursDashboard from './components/ToursDashboard';
import NeighborhoodGuide from './components/NeighborhoodGuide';
import MapDiscovery from './components/MapDiscovery';

type ScreenName = 'explore' | 'my-haven' | 'neighborhood';
type ViewMode = 'grid' | 'map';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('explore');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  // Scroll to premium top layout when screen or viewMode changes
  useEffect(() => {
    if (currentScreen === 'explore' && viewMode === 'map') {
      setTimeout(() => {
        const mapSection = document.getElementById('map-discovery-section');
        if (mapSection) {
          mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [currentScreen, viewMode]);

  // Core Data State
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [savedPropertyIds, setSavedPropertyIds] = useState<string[]>(['prop-5', 'prop-6']);
  const [scheduledTours, setScheduledTours] = useState<Tour[]>(INITIAL_TOURS);

  // Search/Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [priceMaxFilter, setPriceMaxFilter] = useState<number>(5000000);
  const [sortBy, setSortBy] = useState<string>('featured');

  // Booking Modal State
  const [bookingProperty, setBookingProperty] = useState<Property | null>(null);
  const [bookingDate, setBookingDate] = useState('25'); // default day
  const [bookingTime, setBookingTime] = useState('10:00 AM');
  const [bookingType, setBookingType] = useState<'Virtual' | 'In-person'>('Virtual');
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);

  // Detail Slide-over Modal State
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  // Quick Agents Consult State
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [showContactSuccess, setShowContactSuccess] = useState(false);

  // Callback to bookmark/save a property
  const handleToggleSave = (propertyId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setSavedPropertyIds((prev) => {
      if (prev.includes(propertyId)) {
        return prev.filter((id) => id !== propertyId);
      } else {
        return [...prev, propertyId];
      }
    });
  };

  // Reschedule tour
  const handleRescheduleTour = (tourId: string, newDate: string) => {
    setScheduledTours((prev) =>
      prev.map((t) => (t.id === tourId ? { ...t, date: newDate } : t))
    );
  };

  // Cancel tour
  const handleCancelTour = (tourId: string) => {
    setScheduledTours((prev) =>
      prev.map((t) => (t.id === tourId ? { ...t, status: 'Cancelled' as const } : t))
    );
  };

  // Publish newly listed property from Screen 3
  const handlePublishProperty = (newProp: Omit<Property, 'id' | 'agentName' | 'agentPhone'>) => {
    const freshId = `prop-${Date.now()}`;
    const formattedProperty: Property = {
      ...newProp,
      id: freshId,
      agentName: 'Vikram Sharma',
      agentPhone: '+1 (555) 987-6543',
    };
    setProperties((prev) => [formattedProperty, ...prev]);
  };

  // Launch fresh Tour booking Flow
  const handleOpenBooking = (property: Property) => {
    setBookingProperty(property);
    setShowBookingSuccess(false);
  };

  const handleConfirmBooking = () => {
    if (!bookingProperty) return;

    const formattedDate = `Oct ${bookingDate} • ${bookingTime}`;
    const newTour: Tour = {
      id: `tour-${Date.now()}`,
      propertyId: bookingProperty.id,
      propertyTitle: bookingProperty.title,
      propertyImage: bookingProperty.imageUrl,
      date: formattedDate,
      type: bookingType,
      agentName: 'Vikram Sharma',
      status: 'Upcoming',
    };

    setScheduledTours((prev) => [newTour, ...prev]);
    setShowBookingSuccess(true);
  };

  // Filter listings business logic arrays
  const filteredListings = properties.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation =
      locationFilter === 'All' ||
      item.location.toLowerCase().includes(locationFilter.toLowerCase());

    const matchesType =
      typeFilter === 'All' || item.type === typeFilter;

    const matchesPrice = item.price <= priceMaxFilter;

    return matchesSearch && matchesLocation && matchesType && matchesPrice;
  });

  // Sort listings logic
  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'sqft-desc') return b.sqft - a.sqft;
    // Featured first/default
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  const activeSavedProperties = properties.filter((p) => savedPropertyIds.includes(p.id));
  const selectedFullProperty = properties.find((p) => p.id === selectedPropertyId);

  return (
    <div className="bg-[#faf8ff] min-h-screen text-[#191b23] flex flex-col font-sans selection:bg-[#cbd5e1]">
      
      {/* Sleek top bar notifier */}
      <div className="bg-slate-900 text-slate-100 py-2 px-4 text-center text-xs font-semibold flex items-center justify-center gap-2 select-none relative z-50 tracking-wide">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-pulse" />
        <span>EstatePremium: Exclusive listing collection with integrated tour planners</span>
      </div>

      {/* Primary Shared Elegant Navigation Bar Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-100 h-16 sticky top-0 z-40 shadow-sm flex items-center">
        <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6 flex justify-between items-center">
          
          {/* Logo element */}
          <div
            onClick={() => setCurrentScreen('explore')}
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 cursor-pointer select-none transition-opacity hover:opacity-90"
            id="navbar-logo"
          >
            <ShieldCheck className="w-5.5 h-5.5 text-[#004ac6]" />
            <span className="font-semibold tracking-tight text-slate-950">
              EstatePremium
            </span>
          </div>

          {/* Center Tabs Navigation links */}
          <nav className="hidden md:flex items-center gap-8 h-full self-stretch" id="navbar-middle-nav">
            <button
              onClick={() => {
                setCurrentScreen('explore');
                setViewMode('grid');
              }}
              className={`relative h-16 flex items-center text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                currentScreen === 'explore' && viewMode === 'grid'
                  ? 'text-slate-950'
                  : 'text-slate-400 hover:text-slate-800'
              }`}
            >
              Explore Listings
              {currentScreen === 'explore' && viewMode === 'grid' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#004ac6] rounded-full animate-fade-in" />
              )}
            </button>

            <button
              onClick={() => {
                setCurrentScreen('explore');
                setViewMode('map');
              }}
              className={`relative h-16 flex items-center text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                currentScreen === 'explore' && viewMode === 'map'
                  ? 'text-slate-950'
                  : 'text-slate-400 hover:text-slate-800'
              }`}
            >
              Interactive Map
              {currentScreen === 'explore' && viewMode === 'map' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#004ac6] rounded-full animate-fade-in" />
              )}
            </button>

            <button
              onClick={() => setCurrentScreen('my-haven')}
              className={`relative h-16 flex items-center gap-1 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                currentScreen === 'my-haven'
                  ? 'text-slate-950'
                  : 'text-slate-400 hover:text-slate-800'
              }`}
            >
              My Haven
              {activeSavedProperties.length > 0 && (
                <span className="bg-[#004ac6] text-white text-[9px] px-1.5 py-0.5 rounded-full font-extrabold ml-1">
                  {activeSavedProperties.length}
                </span>
              )}
              {currentScreen === 'my-haven' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#004ac6] rounded-full animate-fade-in" />
              )}
            </button>

            <button
              onClick={() => setCurrentScreen('neighborhood')}
              className={`relative h-16 flex items-center text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                currentScreen === 'neighborhood'
                  ? 'text-slate-950'
                  : 'text-slate-400 hover:text-slate-800'
              }`}
            >
              Jaipur Guide
              {currentScreen === 'neighborhood' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#004ac6] rounded-full animate-fade-in" />
              )}
            </button>
          </nav>

          {/* Action on the right side */}
          <div className="flex items-center gap-4" id="navbar-right-actions">
            {/* Profile Avatar Trigger */}
            <button
              onClick={() => setCurrentScreen('my-haven')}
              className="w-9 h-9 rounded-full border border-slate-200 overflow-hidden cursor-pointer flex items-center justify-center bg-slate-50 hover:bg-slate-100 transition-all hover:border-slate-300"
              title="View your My Haven Portal"
            >
              <User className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sticky Tab bar helper (Shown only on small tabs) */}
      <div className="md:hidden sticky top-16 bg-white border-b border-slate-100 z-30 py-2.5 px-4 flex justify-around shadow-sm">
        <button
          onClick={() => {
            setCurrentScreen('explore');
            setViewMode('grid');
          }}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold ${
            currentScreen === 'explore' && viewMode === 'grid' ? 'text-[#004ac6]' : 'text-slate-400'
          }`}
        >
          <List className="w-4 h-4" />
          Listings
        </button>
        <button
          onClick={() => {
            setCurrentScreen('explore');
            setViewMode('map');
          }}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold ${
            currentScreen === 'explore' && viewMode === 'map' ? 'text-[#004ac6]' : 'text-slate-400'
          }`}
        >
          <Map className="w-4 h-4 text-sky-500" />
          Map
        </button>
        <button
          onClick={() => setCurrentScreen('my-haven')}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold relative ${
            currentScreen === 'my-haven' ? 'text-[#004ac6]' : 'text-slate-400'
          }`}
        >
          <Heart className="w-4 h-4" />
          Haven
          {activeSavedProperties.length > 0 && (
            <span className="absolute -top-1 right-2 bg-[#004ac6] text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-black">
              {activeSavedProperties.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setCurrentScreen('neighborhood')}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold ${
            currentScreen === 'neighborhood' ? 'text-[#004ac6]' : 'text-slate-400'
          }`}
        >
          <span className="text-sm leading-none">🕌</span>
          Jaipur Guide
        </button>
      </div>

      {/* Main Core View Area */}
      <main className="w-full max-w-[1280px] mx-auto px-4 md:px-6 py-8 flex-grow">
        
        {/* VIEW 1: EXPLORE / DIRECTORY GRID */}
        {currentScreen === 'explore' && (
          <div className="flex flex-col gap-8">
            
            {/* Header Title with Subhead details */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-150 pb-5">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
                  Browse Exclusive Real Estate
                </h1>
                <p className="text-xs text-[#6B7280] font-medium mt-1.5">
                  Browse available properties listed under RERA regulation with Senior Specialist Vikram Sharma.
                </p>
              </div>

              {/* View Toggle pills */}
              <div className="hidden sm:flex bg-slate-100 p-1 rounded-xl items-center border border-slate-200">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <List className="w-4.5 h-4.5" />
                  Grid Directory
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    viewMode === 'map'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Map className="w-4.5 h-4.5 text-sky-500" />
                  Coordinate Map View
                </button>
              </div>
            </div>

            {/* Comprehensive RERA Filter Bar Panel */}
            <section className="bg-white rounded-2xl border border-[#E2E8F0] p-4.5 md:p-6 shadow-sm flex flex-col gap-5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wider mb-1">
                <SlidersHorizontal className="w-4 h-4 text-[#004ac6]" />
                <span>Search Filters Matrix</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
                
                {/* Search Text Input Box */}
                <div className="lg:col-span-4 flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    Quick Search Keyword
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                      <Search className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#004ac6] placeholder:text-slate-400"
                      placeholder="e.g. Skyline, Bel Air, Flat..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                {/* Location Filter Selection */}
                <div className="lg:col-span-2.5 flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    Location Locale
                  </label>
                  <div className="relative">
                    <select
                      className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 cursor-pointer focus:outline-none focus:border-[#004ac6] appearance-none"
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                    >
                      <option value="All">All Locations (NY &amp; Jaipur)</option>
                      <option value="West End">West End</option>
                      <option value="Marina Bay">Marina Bay</option>
                      <option value="Downtown">Downtown Core</option>
                      <option value="Financial">Financial District</option>
                      <option value="Jaipur">Malviya Nagar, Jaipur</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Property Type Selection */}
                <div className="lg:col-span-2 flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    Property Type
                  </label>
                  <div className="relative">
                    <select
                      className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 cursor-pointer focus:outline-none focus:border-[#004ac6] appearance-none"
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                    >
                      <option value="All">All Types</option>
                      <option value="Villa">Villa Listing</option>
                      <option value="Flat">Flat Apartment</option>
                      <option value="Townhouse">Townhouse</option>
                      <option value="Land">Residential Land</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Price Range max slider values */}
                <div className="lg:col-span-3.5 flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      Max Price Level
                    </label>
                    <span className="text-[11px] font-extrabold text-[#004ac6]">
                      {priceMaxFilter === 5000000
                        ? 'Unlimited'
                        : `$${(priceMaxFilter / 1000000).toFixed(2)}M`}
                    </span>
                  </div>
                  <div className="flex items-center h-11 bg-slate-50 border border-slate-200 rounded-xl px-4.5 gap-3">
                    <input
                      type="range"
                      min={1000000}
                      max={5000000}
                      step={250000}
                      className="w-full cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none accent-[#004ac6]"
                      value={priceMaxFilter}
                      onChange={(e) => setPriceMaxFilter(Number(e.target.value))}
                    />
                  </div>
                </div>
              </div>

              {/* Secondary sorting controls line */}
              <div className="flex flex-wrap justify-between items-center gap-3 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="font-bold">Active Listings Yielded:</span>
                  <span className="bg-slate-100 text-slate-800 font-bold px-2 py-0.5 rounded-md text-xs">
                    {sortedListings.length} results
                  </span>
                  {(searchQuery || locationFilter !== 'All' || typeFilter !== 'All' || priceMaxFilter < 5000000) && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setLocationFilter('All');
                        setTypeFilter('All');
                        setPriceMaxFilter(5000000);
                      }}
                      className="text-[#DC2626] font-bold text-xs hover:underline cursor-pointer ml-2 select-none"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>

                {/* Listing Sorters */}
                <div className="flex items-center gap-2">
                  <span className="font-bold">Sort Listings:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-slate-200 rounded-lg text-xs font-semibold px-2 py-1 cursor-pointer focus:outline-none"
                  >
                    <option value="featured">Featured Priority</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="sqft-desc flex">Metric: Covered Area (Max)</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Primary Columns Scaffolding (2 Columns: Sticky Agent Sidebar & Grid List OR Map View) */}
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              
              {/* Agent Profile Left Side Block */}
              <AgentProfile
                onScheduleConsultation={() => setShowConsultationModal(true)}
                onContactAgent={() => {
                  setShowConsultationModal(true);
                }}
              />

              {/* Right Side listings content */}
              <div className="flex-grow w-full min-w-0">
                
                {/* Mode A: Grid view list */}
                {viewMode === 'grid' && (
                  <div>
                    {sortedListings.length === 0 ? (
                      <div className="bg-white border border-slate-200 rounded-2xl p-16 text-center flex flex-col items-center justify-center gap-4">
                        <span className="text-4xl text-slate-300">🔍</span>
                        <div>
                          <h4 className="font-bold text-sm text-[#1A1A1A] mb-1">No matches found</h4>
                          <p className="text-xs text-[#6B7280] max-w-sm mx-auto">
                            We couldn't locate any premium listings matching those parameters. Try resetting filters or expanding your maximum price bracket.
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            setSearchQuery('');
                            setLocationFilter('All');
                            setTypeFilter('All');
                            setPriceMaxFilter(5000000);
                          }}
                          className="bg-slate-900 text-white font-bold text-xs px-4 py-2 rounded-lg cursor-pointer transition-transform active:scale-95 shadow-sm"
                        >
                          Show All Listings
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {sortedListings.map((p) => (
                          <PropertyCard
                            key={p.id}
                            property={p}
                            isSaved={savedPropertyIds.includes(p.id)}
                            onToggleSave={(e) => handleToggleSave(p.id, e)}
                            onSelect={() => setSelectedPropertyId(p.id)}
                            onBookTour={(e) => {
                              e.stopPropagation();
                              handleOpenBooking(p);
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Mode B: Coordinate discovery map */}
                {viewMode === 'map' && (
                  <div id="map-discovery-section" className="scroll-mt-20">
                    <MapDiscovery
                      properties={properties}
                      savedIds={savedPropertyIds}
                      onToggleSave={handleToggleSave}
                      onSelectProperty={(id) => setSelectedPropertyId(id)}
                      onBookTour={(prop) => handleOpenBooking(prop)}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: MY HAVEN PORTAL CHASSIS */}
        {currentScreen === 'my-haven' && (
          <ToursDashboard
            savedProperties={activeSavedProperties}
            upcomingTours={scheduledTours}
            onRemoveSave={(id) => handleToggleSave(id)}
            onRescheduleTour={handleRescheduleTour}
            onCancelTour={handleCancelTour}
            onSelectProperty={(id) => setSelectedPropertyId(id)}
            onToggleMapView={() => {
              setCurrentScreen('explore');
              setViewMode('map');
            }}
            onViewListings={() => {
              setCurrentScreen('explore');
              setViewMode('grid');
            }}
          />
        )}

        {/* VIEW 3: NEIGHBORHOOD GUIDE (Jaipur) */}
        {currentScreen === 'neighborhood' && (
          <NeighborhoodGuide
            onBrowseListings={(prefix) => {
              setLocationFilter(prefix);
              setCurrentScreen('explore');
              setViewMode('grid');
            }}
            onViewMap={() => {
              setCurrentScreen('explore');
              setViewMode('map');
            }}
          />
        )}
      </main>

      {/* Property Details slide-over sheet drawer */}
      {selectedFullProperty && (
        <div className="fixed inset-0 bg-[#1A1A1A]/40 backdrop-blur-sm flex items-center justify-end z-[100] animate-in fade-in duration-200">
          <div className="bg-white h-full w-full max-w-xl shadow-2xl overflow-y-auto flex flex-col relative animate-in slide-in-from-right duration-350">
            {/* Close trigger button */}
            <button
              onClick={() => setSelectedPropertyId(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/95 backdrop-blur shadow-sm border border-slate-150 flex items-center justify-center text-slate-800 hover:text-[#DC2626] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Giant detail Photo */}
            <div className="relative aspect-video bg-slate-100 flex-shrink-0">
              <img
                alt={selectedFullProperty.title}
                className="w-full h-full object-cover"
                src={selectedFullProperty.imageUrl}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-slate-900/40 text-white text-xs px-3 py-1 rounded-full font-bold">
                {selectedFullProperty.type} Listing
              </div>
            </div>

            {/* Content particulars */}
            <div className="p-6 md:p-8 flex flex-col gap-6">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-black text-slate-900">
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'USD',
                      maximumFractionDigits: 0,
                    }).format(selectedFullProperty.price)}
                  </h1>
                  <h2 className="text-base font-bold text-slate-800 mt-1">
                    {selectedFullProperty.title}
                  </h2>
                  <p className="text-xs text-slate-500 font-semibold mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#004ac6]" />
                    {selectedFullProperty.location}
                  </p>
                </div>

                <button
                  onClick={() => handleToggleSave(selectedFullProperty.id)}
                  className="w-11 h-11 bg-[#F1F5F9] hover:bg-[#cbd5e1] rounded-xl flex items-center justify-center text-[#004ac6] cursor-pointer"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      savedPropertyIds.includes(selectedFullProperty.id)
                        ? 'fill-[#004ac6] text-[#004ac6]'
                        : 'text-slate-500'
                    }`}
                  />
                </button>
              </div>

              {/* Metrics grid row */}
              <div className="grid grid-cols-3 gap-4 border-y border-slate-100 py-4 text-center">
                <div className="flex flex-col">
                  <span className="font-black text-lg text-slate-900">
                    {selectedFullProperty.beds}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Bedrooms</span>
                </div>
                <div className="flex flex-col border-x border-slate-100">
                  <span className="font-black text-lg text-slate-900">
                    {selectedFullProperty.baths}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Bathrooms</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-lg text-slate-900">
                    {selectedFullProperty.sqft.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Sq Ft Total</span>
                </div>
              </div>

              {/* RERA and agent contact cards */}
              <div className="bg-[#f3f3fe] border border-[#cbd5e1] rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <img
                    alt="Agent profile tiny"
                    className="w-12 h-12 rounded-full object-cover border border-white"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZs3a30ye5Ejo8PbKVYukZfN28oYiou5C7NfasMJGQfAgyovKRhgKv209FBbdSbyY76ezBxYZHC6K4A9BFGFdSWPRtLvlGXeisqBMW4mYTkFCgzZ0_MEN3Zk1WTT6ototfkjdqemJGxphJh74RYEVto--4Qw4HAYOFsqq7qyCzcHvgaJL_y320pNE70Nn2pH-C2cmHUa-4-fzkAJkoiR9-Fxj6ArXyGEzS_6uXnXJe_J7-XEgJRReNWd5fOVGb-Ilqaq8vIQ7l_C2B"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-[#1A1A1A]">
                      {selectedFullProperty.agentName}
                    </h4>
                    <span className="text-[10px] bg-white text-[#004ac6] px-2 py-0.5 rounded-full font-bold border border-slate-100">
                      RERA Specialist Assigned
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <a
                    href="tel:+15559876543"
                    className="flex-1 bg-white hover:bg-slate-50 text-[#1a1a1a] border border-slate-200 h-10 rounded-lg text-xs font-bold font-mono tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#004ac6]" />
                    Call Broker
                  </a>
                  <button
                    onClick={() => {
                      setSelectedPropertyId(null);
                      setShowConsultationModal(true);
                    }}
                    className="flex-grow bg-[#004ac6] hover:bg-[#003ea8] text-white h-10 rounded-lg text-xs font-bold tracking-wide flex items-center justify-center"
                  >
                    Inquire Online
                  </button>
                </div>
              </div>

              {/* Detailed specification list */}
              <div className="flex flex-col gap-3">
                <h4 className="font-bold text-xs text-slate-500 uppercase tracking-widest">
                  Key Structural Specs
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-slate-700">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between">
                    <span className="text-slate-400">Listed:</span>
                    <span>6 Days ago</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between">
                    <span className="text-slate-400">Heating:</span>
                    <span>Central HVAC</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between">
                    <span className="text-slate-400">Waterfront:</span>
                    <span>No</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between">
                    <span className="text-slate-400">Parking space:</span>
                    <span>2 Covered</span>
                  </div>
                </div>
              </div>

              {/* Bottom instant action schedule */}
              <button
                onClick={() => {
                  setSelectedPropertyId(null);
                  handleOpenBooking(selectedFullProperty);
                }}
                className="w-full bg-[#004ac6] hover:bg-[#003ea8] text-white font-bold h-12 rounded-xl text-xs tracking-wider uppercase mt-3 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                Schedule Live Virtual Walkthrough Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booking Dialog Modal Flow overlay widget */}
      {bookingProperty && (
        <div className="fixed inset-0 bg-[#1A1A1A]/40 backdrop-blur-sm flex items-center justify-center z-[110] p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
            {/* Header image with overlay close */}
            <div className="relative aspect-video bg-slate-100">
              <img
                alt={bookingProperty.title}
                className="w-full h-full object-cover"
                src={bookingProperty.imageUrl}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
              
              <button
                onClick={() => setBookingProperty(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white cursor-pointer border border-white/10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-5 pr-5">
                <span className="bg-[#E6F4F1] text-[#0F766E] text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full mb-1 inline-block">
                  {bookingProperty.type} Walkthrough
                </span>
                <h3 className="font-extrabold text-base text-white">{bookingProperty.title}</h3>
                <p className="text-[11px] text-white/80 font-medium truncate mt-0.5">
                  {bookingProperty.location}
                </p>
              </div>
            </div>

            {/* Success state */}
            {showBookingSuccess ? (
              <div className="p-8 text-center flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-[#E6F4F1] text-[#0F766E] flex items-center justify-center mb-4">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="font-extrabold text-xl text-slate-900 mb-1">
                  Virtual Walkthrough Scheduled!
                </h4>
                <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                  Your appointment for <strong>Oct {bookingDate} • {bookingTime}</strong> has been registered with agent{' '}
                  <strong>Vikram Sharma</strong>. An invitation link with secure Google Meet coordinates has been dispatched to your email.
                </p>

                <div className="flex gap-3 w-full">
                  <button
                    onClick={() => {
                      setBookingProperty(null);
                      setCurrentScreen('my-haven');
                    }}
                    className="flex-1 bg-slate-950 text-white font-bold h-11 rounded-lg text-xs cursor-pointer hover:bg-slate-850"
                  >
                    View in My Haven Portal
                  </button>
                  <button
                    onClick={() => setBookingProperty(null)}
                    className="px-4 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-[#1A1A1A] text-xs font-bold h-11 rounded-lg cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 md:p-8 flex flex-col gap-5">
                <div>
                  <h4 className="font-bold text-sm text-[#1A1A1A]">Schedule virtual tours</h4>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    Select a secure date and timing for a livestream audio or video playthrough.
                  </p>
                </div>

                {/* Tour medium selector */}
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 self-start">
                  <button
                    onClick={() => setBookingType('Virtual')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      bookingType === 'Virtual' ? 'bg-[#004ac6] text-white' : 'text-slate-500'
                    }`}
                  >
                    Virtual walk-thru
                  </button>
                  <button
                    onClick={() => setBookingType('In-person')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      bookingType === 'In-person' ? 'bg-indigo-950 text-white' : 'text-slate-500'
                    }`}
                  >
                    In-person Tour
                  </button>
                </div>

                {/* Date slots chips selectors */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    October Date Slot
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { l: 'Wed', d: '24', available: true },
                      { l: 'Thu', d: '25', available: true },
                      { l: 'Fri', d: '26', available: true },
                      { l: 'Sat', d: '27', available: false },
                    ].map((slot) => (
                      <button
                        key={slot.d}
                        disabled={!slot.available}
                        onClick={() => setBookingDate(slot.d)}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-all ${
                          !slot.available
                            ? 'bg-slate-50 border-slate-100 text-slate-300 pointer-events-none'
                            : bookingDate === slot.d
                            ? 'bg-[#f3f3fe] border-[#004ac6] text-[#004ac6] font-bold scale-[1.02]'
                            : 'border-slate-200 text-[#1a1a1a] hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-[9px] uppercase tracking-wider text-slate-400">
                          {slot.l}
                        </span>
                        <span className="font-extrabold text-sm">{slot.d}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time dropdown */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Desired Time Slot
                  </span>
                  <select
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:30 AM">10:30 AM (Highly Recommended)</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="02:30 PM">02:30 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>

                <div className="flex gap-3 justify-end items-center mt-3 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setBookingProperty(null)}
                    className="font-bold text-xs text-slate-400 hover:text-slate-600 p-2"
                  >
                    Dismiss
                  </button>
                  <button
                    onClick={handleConfirmBooking}
                    className="bg-[#004ac6] hover:bg-[#003ea8] text-white font-bold h-11 px-6 rounded-lg text-xs cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Book Walkthrough Call
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Vikram Consultation Modal */}
      {showConsultationModal && (
        <div className="fixed inset-0 bg-[#1A1A1A]/40 backdrop-blur-sm flex items-center justify-center z-[110] p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => {
                setShowConsultationModal(false);
                setShowContactSuccess(false);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {showContactSuccess ? (
              <div className="text-center py-6 flex flex-col items-center">
                <span className="w-12 h-12 rounded-full bg-[#E6F4F1] text-[#0F766E] flex items-center justify-center mb-4">
                  <Check className="w-6 h-6" />
                </span>
                <h4 className="font-extrabold text-lg text-slate-900 mb-1">Inquiry Sent Successfully!</h4>
                <p className="text-xs text-slate-500 max-w-xs leading-normal">
                  Your callback particulars have been integrated into Senior Broker Vikram Sharma's active client queue. Expect contact within 60 minutes.
                </p>
                <button
                  onClick={() => {
                    setShowConsultationModal(false);
                    setShowContactSuccess(false);
                  }}
                  className="w-full bg-slate-900 text-white font-bold h-11 rounded-lg text-xs mt-6 cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <img
                    alt="Vikram tiny"
                    className="w-12 h-12 rounded-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZs3a30ye5Ejo8PbKVYukZfN28oYiou5C7NfasMJGQfAgyovKRhgKv209FBbdSbyY76ezBxYZHC6K4A9BFGFdSWPRtLvlGXeisqBMW4mYTkFCgzZ0_MEN3Zk1WTT6ototfkjdqemJGxphJh74RYEVto--4Qw4HAYOFsqq7qyCzcHvgaJL_y320pNE70Nn2pH-C2cmHUa-4-fzkAJkoiR9-Fxj6ArXyGEzS_6uXnXJe_J7-XEgJRReNWd5fOVGb-Ilqaq8vIQ7l_C2B"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-extrabold text-sm text-[#1A1A1A]">Consult with Vikram</h3>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black text-[#004ac6]">
                      Direct Queue Access
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setShowContactSuccess(true);
                  }}
                  className="space-y-4"
                >
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Your Mobile No</label>
                    <input
                      required
                      type="tel"
                      placeholder="e.g. +91 98290 12345"
                      className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Consultation Intent</label>
                    <select className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold cursor-pointer">
                      <option>Buying Luxury Residence ($1.5M+ Budget)</option>
                      <option>Listing my high-end villa under RERA</option>
                      <option>Investor Portfolio expansion advice</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 bg-[#004ac6] hover:bg-[#003ea8] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer mt-2"
                  >
                    Submit Secure Request
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* High-Contrast Luxury Footer Block */}
      <footer className="bg-[#111827] text-[#9CA3AF] border-t border-slate-800 py-16 px-4 mt-auto">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-white font-extrabold text-lg">
              <ShieldCheck className="w-5 h-5 text-[#004ac6]" />
              <span>EstatePremium</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold">
              The premier digital destination for ultra-luxury residential portfolios, connecting high-net-worth investors with verified agents.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-white text-xs font-bold uppercase tracking-wider">Services Matrix</span>
            <ul className="space-y-2 text-xs font-semibold">
              <li className="hover:text-white cursor-pointer" onClick={() => { setCurrentScreen('explore'); setViewMode('grid'); }}>
                Buy Luxury Villas
              </li>
              <li className="hover:text-white cursor-pointer" onClick={() => { setShowConsultationModal(true); }}>
                Inquire For Brokerage
              </li>
              <li className="hover:text-white cursor-pointer" onClick={() => { setCurrentScreen('explore'); setViewMode('map'); }}>
                Interactive Geographic Scouting
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-white text-xs font-bold uppercase tracking-wider">Expertise Hotspots</span>
            <ul className="space-y-2 text-xs font-semibold">
              <li className="hover:text-white cursor-pointer" onClick={() => { setCurrentScreen('neighborhood'); }}>
                Malviya Nagar Core, Jaipur
              </li>
              <li className="hover:text-white cursor-pointer" onClick={() => { setLocationFilter('West End'); setCurrentScreen('explore'); }}>
                West End Estates, NY
              </li>
              <li className="hover:text-white cursor-pointer" onClick={() => { setLocationFilter('Marina Bay'); setCurrentScreen('explore'); }}>
                Marina Bay Towers, Ocean Front
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 bg-slate-900 p-5 rounded-2xl border border-slate-800">
            <span className="text-white text-xs font-bold uppercase tracking-wider block mb-1">
              Connect with Senior Advisor
            </span>
            <span className="text-xs text-slate-300 font-bold block">Vikram Sharma</span>
            <span className="text-[11px] text-slate-400 font-medium block">Licensed Senior Specialist • RERA #RAJ-A-2023-441</span>
            
            <button
              onClick={() => setShowConsultationModal(true)}
              className="bg-[#004ac6] hover:bg-[#003ea8] text-white text-xs font-bold py-2 px-4 rounded-lg mt-3 self-start cursor-pointer transition-colors"
            >
              Order Callback
            </button>
          </div>
        </div>

        {/* Unified, Premium Interactive Mock Support & Community Channels Bar */}
        <div className="max-w-[1280px] mx-auto border-t border-slate-800/80 pt-8 pb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="https://wa.me/919829012345"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-slate-900/30 border border-slate-800/80 p-4 rounded-xl hover:border-[#004ac6]/60 hover:bg-slate-900/60 transition-all group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-[#004ac6]/10 border border-[#004ac6]/20 text-[#004ac6] flex items-center justify-center group-hover:scale-105 transition-transform">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block leading-none mb-1">WhatsApp Chat</span>
              <span className="text-sm text-slate-200 font-semibold font-mono tracking-wide">+91 98290 12345</span>
            </div>
          </a>

          <a
            href="https://instagram.com/estatepremium"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-slate-900/30 border border-slate-800/80 p-4 rounded-xl hover:border-[#004ac6]/60 hover:bg-slate-900/60 transition-all group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-[#004ac6]/10 border border-[#004ac6]/20 text-[#004ac6] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Instagram className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block leading-none mb-1">Instagram Feed</span>
              <span className="text-sm text-slate-200 font-semibold">@estatepremium.jaipur</span>
            </div>
          </a>

          <a
            href="mailto:contact@estatepremium.com"
            className="flex items-center gap-4 bg-slate-900/30 border border-slate-800/80 p-4 rounded-xl hover:border-[#004ac6]/60 hover:bg-slate-900/60 transition-all group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-[#004ac6]/10 border border-[#004ac6]/20 text-[#004ac6] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block leading-none mb-1">Email Desk</span>
              <span className="text-sm text-slate-200 font-semibold font-mono">contact@estatepremium.com</span>
            </div>
          </a>
        </div>

        <div className="max-w-[1280px] mx-auto border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-semibold">
          <span>© 2026 EstatePremium Real Estate Partners. All rights reserved.</span>
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer">Security Certifications</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
