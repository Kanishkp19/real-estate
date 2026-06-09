import React, { useState } from 'react';
import { MapPin, Navigation, Maximize, Heart, Check, Info, ZoomIn, ZoomOut } from 'lucide-react';
import { Property } from '../data';

interface MapDiscoveryProps {
  properties: Property[];
  savedIds: string[];
  onToggleSave: (id: string, e: React.MouseEvent) => void;
  onSelectProperty: (id: string) => void;
  onBookTour: (property: Property) => void;
}

export default function MapDiscovery({
  properties,
  savedIds,
  onToggleSave,
  onSelectProperty,
  onBookTour,
}: MapDiscoveryProps) {
  const [selectedPinId, setSelectedPinId] = useState<string | null>(properties[0]?.id || null);
  const [mapLocationFilter, setMapLocationFilter] = useState<string>('All');
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  // Filter properties based on map location pills
  const filteredProperties = properties.filter((p) => {
    if (mapLocationFilter === 'All') return true;
    return p.location.toLowerCase().includes(mapLocationFilter.toLowerCase());
  });

  const selectedProperty = properties.find((p) => p.id === selectedPinId);

  return (
    <div className="w-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-xl flex flex-col lg:flex-row h-[550px]" id="map-discovery-root">
      {/* Map Graphic Area */}
      <div className="flex-grow relative bg-[#1E293B] overflow-hidden flex items-center justify-center select-none group min-h-[300px]">
        {/* Background Stylized Vector Mesh Network Grid */}
        <div 
          className="absolute inset-0 opacity-25 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] transition-transform duration-300"
          style={{ transform: `scale(${zoomLevel / 100})` }}
        ></div>

        {/* Abstract Architectural Zoning Districts Map */}
        <svg
          className="absolute inset-0 w-full h-full opacity-10 stroke-slate-500 fill-none transition-transform duration-300 pointer-events-none"
          style={{ transform: `scale(${zoomLevel / 100})` }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {/* Roads, Coastlines, Zones */}
          <path d="M0,20 Q40,35 60,10 T100,50" strokeWidth="1" />
          <path d="M20,0 Q35,40 10,60 T50,100" strokeWidth="1" />
          <path d="M80,0 L80,100" strokeWidth="1.5" strokeDasharray="2,2" />
          <path d="M0,80 L100,80" strokeWidth="1.5" strokeDasharray="2,2" />
          {/* Bay shore */}
          <ellipse cx="90" cy="50" rx="30" ry="40" className="fill-slate-800/10" />
        </svg>

        {/* Floating Controls */}
        <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap gap-2 justify-between items-center pointer-events-none">
          {/* Pills (Pointer-events auto) */}
          <div className="flex bg-slate-950/80 backdrop-blur-md rounded-xl p-1 border border-slate-800 pointer-events-auto shadow-lg overflow-x-auto hide-scrollbar max-w-full">
            {['All', 'West End', 'Downtown Core', 'Marina Bay', 'Financial', 'Jaipur'].map((loc) => (
              <button
                key={loc}
                onClick={() => setMapLocationFilter(loc)}
                className={`px-3.5 py-1.5 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
                  mapLocationFilter === loc
                    ? 'bg-[#004ac6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          {/* Map Status Badge */}
          <div className="bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-800 flex items-center gap-1.5 text-emerald-400 text-[10px] font-bold pointer-events-auto shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            GPS ACTIVE
          </div>
        </div>

        {/* Zoom Controls */}
        <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-1.5 bg-slate-950/80 border border-slate-800 rounded-xl p-1 pointer-events-auto">
          <button
            onClick={() => setZoomLevel((z) => Math.min(z + 10, 160))}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="h-px bg-slate-800"></div>
          <button
            onClick={() => setZoomLevel((z) => Math.max(z - 10, 80))}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic coordinate pins */}
        {filteredProperties.map((prop) => {
          const isSelected = prop.id === selectedPinId;
          return (
            <div
              key={prop.id}
              className="absolute z-10 transition-all duration-300"
              style={{
                left: `${prop.coordinates.x}%`,
                top: `${prop.coordinates.y}%`,
                transform: `translate(-50%, -50%) scale(${zoomLevel / 100})`,
              }}
            >
              {/* Pulsing ring underneath (only if highlighted) */}
              {isSelected && (
                <div className="absolute -inset-4 rounded-full border-2 border-dashed border-[#004ac6]/60 animate-spin duration-1000 select-none pointer-events-none"></div>
              )}

              {/* Pin wrapper */}
              <button
                onClick={() => setSelectedPinId(prop.id)}
                className={`py-1 px-2.5 rounded-full flex items-center gap-1 cursor-pointer transition-all duration-200 shadow-md ${
                  isSelected
                    ? 'bg-[#004ac6] border-2 border-white text-white z-20 scale-110'
                    : 'bg-slate-900/90 hover:bg-slate-850 hover:scale-105 border border-slate-700 text-slate-300'
                }`}
              >
                <MapPin className={`w-3 h-3 ${isSelected ? 'text-white' : 'text-[#38bdf8]'}`} />
                <span className="font-bold text-[10px] tracking-wide font-mono">
                  ${(prop.price / 1000000).toFixed(1)}M
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Map Metadata Sidebar Detail Sheet */}
      <div className="w-full lg:w-[320px] bg-slate-950 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col justify-between p-6">
        {selectedProperty ? (
          <div className="flex flex-col gap-5 flex-grow justify-between">
            {/* Upper static specs data */}
            <div className="flex flex-col gap-4">
              <span className="text-[9px] uppercase tracking-widest font-black text-[#38bdf8] bg-slate-900 border border-slate-800 py-1 px-2 rounded-md self-start">
                Property Scout Selected
              </span>

              {/* Thumbnail size photo with save toggles */}
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                <img
                  alt={selectedProperty.title}
                  className="w-full h-full object-cover"
                  src={selectedProperty.imageUrl}
                  referrerPolicy="no-referrer"
                />

                <button
                  onClick={(e) => onToggleSave(selectedProperty.id, e)}
                  className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-950/80 backdrop-blur-md flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      savedIds.includes(selectedProperty.id) ? 'fill-[#004ac6] text-[#004ac6]' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Stats & Address text */}
              <div className="flex flex-col gap-1">
                <h3 className="font-black text-xl text-white">
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    maximumFractionDigits: 0,
                  }).format(selectedProperty.price)}
                </h3>
                <h4 className="font-bold text-xs text-slate-200 mt-1 truncate">{selectedProperty.title}</h4>
                <p className="text-[10px] text-slate-400 font-semibold truncate leading-tight dark:text-slate-400">
                  {selectedProperty.location}
                </p>
              </div>

              {/* technical tags metrics */}
              <div className="flex items-center gap-4 bg-slate-900/60 p-3 rounded-xl border border-slate-850 text-slate-300 text-[11px] font-bold">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Beds:</span>
                  <span>{selectedProperty.beds}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Baths:</span>
                  <span>{selectedProperty.baths}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Sqft:</span>
                  <span>{selectedProperty.sqft}</span>
                </div>
              </div>
            </div>

            {/* Bottom immediate actions */}
            <div className="flex flex-col gap-2 mt-4">
              <button
                onClick={() => onSelectProperty(selectedProperty.id)}
                className="w-full bg-[#004ac6] hover:bg-[#003ea8] text-white font-bold h-11 rounded-lg text-xs tracking-wide transition-all cursor-pointer"
              >
                Inspect Interior Details
              </button>
              <button
                onClick={() => onBookTour(selectedProperty)}
                className="w-full bg-transparent hover:bg-slate-900 border border-slate-700 text-slate-300 hover:text-white font-bold h-11 rounded-lg text-xs tracking-wide transition-all cursor-pointer"
              >
                Schedule Virtual Tour
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center gap-3 my-auto text-slate-500">
            <Navigation className="w-10 h-10 stroke-1 text-slate-700 animate-pulse" />
            <div>
              <h4 className="font-bold text-xs text-slate-300">No Pin Selected</h4>
              <p className="text-[10px] text-slate-500 max-w-[200px] mt-1 lead-relaxed">
                Click any coordinate pin value on the interactive board to inspect premium details or order walkthrough events.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
