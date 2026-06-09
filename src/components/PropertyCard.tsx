import React from 'react';
import { Bed, Bath, Maximize, Heart, Calendar } from 'lucide-react';
import { Property } from '../data';

interface PropertyCardProps {
  key?: string;
  property: Property;
  isSaved: boolean;
  onToggleSave: (e: React.MouseEvent) => void;
  onSelect: () => void;
  onBookTour: (e: React.MouseEvent) => void;
}

export default function PropertyCard({
  property,
  isSaved,
  onToggleSave,
  onSelect,
  onBookTour,
}: PropertyCardProps) {
  return (
    <div
      onClick={onSelect}
      className="group bg-white rounded-2xl overflow-hidden flex flex-col cursor-pointer border border-[#E2E8F0] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
    >
      {/* Property image with overlay badges */}
      <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
        <img
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={property.imageUrl}
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Status badges */}
        <div className="absolute top-3 left-3 flex gap-1.5 z-10">
          {property.isFeatured && (
            <span className="bg-[#004ac6] text-white px-3 py-1 rounded-full text-[11px] font-bold shadow-sm">
              Featured
            </span>
          )}
          {property.isNew && (
            <span className="bg-white text-[#1A1A1A] px-3 py-1 rounded-full text-[11px] font-bold shadow-sm border border-slate-200">
              New
            </span>
          )}
        </div>

        {/* Favorite heart toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(e);
          }}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#004ac6] shadow-sm hover:scale-105 hover:bg-white transition-all cursor-pointer"
          title={isSaved ? "Remove from Favorites" : "Save to Favorites"}
        >
          <Heart
            className={`w-4 h-4 ${isSaved ? 'fill-[#004ac6] text-[#004ac6]' : 'text-[#6B7280]'}`}
          />
        </button>

        {/* Quick schedule overlay action */}
        <div className="absolute inset-0 bg-[#1A1A1A]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBookTour(e);
            }}
            className="pointer-events-auto bg-white text-[#1A1A1A] font-semibold text-xs px-4 py-2.5 rounded-lg flex items-center gap-1.5 shadow-md hover:bg-slate-50 transition-colors transform translate-y-2 group-hover:translate-y-0 duration-300"
          >
            <Calendar className="w-3.5 h-3.5 text-[#004ac6]" />
            Schedule Virtual Tour
          </button>
        </div>
      </div>

      {/* Meta block info */}
      <div className="p-5 flex flex-col gap-2 flex-grow">
        <div className="flex items-baseline justify-between">
          <span className="font-bold text-lg text-[#1a1a1a] font-sans">
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0,
            }).format(property.price)}
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#0F766E] bg-[#E6F4F1] px-2 py-0.5 rounded">
            {property.type}
          </span>
        </div>

        <h4 className="font-semibold text-sm text-[#1A1A1A] group-hover:text-[#004ac6] transition-colors truncate">
          {property.title}
        </h4>
        <p className="text-xs text-[#6B7280] truncate">{property.location}</p>

        {/* Specifications */}
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100 text-[#475569] text-xs font-semibold">
          <div className="flex items-center gap-1">
            <Bed className="w-4 h-4 text-slate-400" />
            <span>{property.beds} <span className="font-normal text-slate-400">Beds</span></span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-4 h-4 text-slate-400" />
            <span>{property.baths} <span className="font-normal text-slate-400">Baths</span></span>
          </div>
          <div className="flex items-center gap-1">
            <Maximize className="w-4 h-4 text-slate-400" />
            <span>{property.sqft.toLocaleString()} <span className="font-normal text-slate-400">sqft</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}
