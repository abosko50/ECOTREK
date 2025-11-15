import { X, MapPin, Navigation, Search } from "lucide-react";
import { useState } from "react";

interface ChangeLocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLocation: string;
  onLocationChange: (location: string) => void;
}

const fordLocations = [
  {
    name: "Livonia, MI",
    address: "12000 Farmington Rd, Livonia, MI 48150",
    distance: "Current Location",
    popular: true
  },
  {
    name: "World Headquarters",
    address: "1 American Rd, Dearborn, MI 48126",
    distance: "8.3 mi from you",
    popular: true
  },
  {
    name: "Product Development Center",
    address: "15000 Commerce Dr N, Dearborn, MI 48126",
    distance: "7.8 mi from you",
    popular: true
  },
  {
    name: "Research & Innovation Center",
    address: "2101 Village Rd, Dearborn, MI 48124",
    distance: "9.1 mi from you",
    popular: false
  },
  {
    name: "Rouge Complex",
    address: "3001 Miller Rd, Dearborn, MI 48121",
    distance: "10.2 mi from you",
    popular: false
  },
  {
    name: "Flat Rock Assembly",
    address: "1 International Dr, Flat Rock, MI 48134",
    distance: "24.5 mi from you",
    popular: false
  },
  {
    name: "Michigan Assembly Plant",
    address: "38111 Van Born Rd, Wayne, MI 48184",
    distance: "6.8 mi from you",
    popular: false
  },
  {
    name: "Dearborn Truck Plant",
    address: "3001 Miller Rd, Dearborn, MI 48120",
    distance: "10.5 mi from you",
    popular: false
  }
];

export default function ChangeLocationModal({ isOpen, onClose, currentLocation, onLocationChange }: ChangeLocationModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  
  if (!isOpen) return null;

  const filteredLocations = fordLocations.filter(location =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLocationSelect = (locationName: string) => {
    onLocationChange(locationName);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div 
        className="bg-[#000f5c] w-full max-w-lg rounded-t-2xl sm:rounded-2xl max-h-[85vh] overflow-hidden flex flex-col animate-in slide-in-from-bottom duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#010c46] p-4 flex items-center justify-between border-b border-primary/20">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary" />
            <h3 className="text-white">Change Location</h3>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-white transition-colors p-2 -mr-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-[#010c46] border-b border-primary/20">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#000f5c] border border-primary/20 rounded-lg py-2 pl-10 pr-4 text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 pb-6">
          {/* Use Current Location */}
          <button
            onClick={() => handleLocationSelect("Current Location (GPS)")}
            className="w-full bg-primary hover:bg-primary/90 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors mb-4"
          >
            <Navigation className="w-4 h-4" />
            <span>Use Current Location</span>
          </button>

          {/* Popular Locations */}
          <div className="mb-4">
            <label className="text-white uppercase tracking-wide block mb-3">Popular Locations</label>
            <div className="space-y-2">
              {filteredLocations
                .filter(loc => loc.popular)
                .map((location, index) => (
                  <button
                    key={index}
                    onClick={() => handleLocationSelect(location.name)}
                    className={`w-full bg-[#010c46] hover:bg-[#010c46]/80 text-left p-4 rounded-lg border transition-colors ${
                      currentLocation === location.name 
                        ? 'border-primary' 
                        : 'border-primary/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-white">{location.name}</p>
                          {currentLocation === location.name && (
                            <span className="caption text-primary bg-primary/10 px-2 py-0.5 rounded">Current</span>
                          )}
                        </div>
                        <p className="caption text-muted-foreground">{location.address}</p>
                      </div>
                      <span className="caption text-primary flex-shrink-0">{location.distance}</span>
                    </div>
                  </button>
                ))}
            </div>
          </div>

          {/* All Locations */}
          {filteredLocations.filter(loc => !loc.popular).length > 0 && (
            <div>
              <label className="text-white uppercase tracking-wide block mb-3">All Ford Locations</label>
              <div className="space-y-2">
                {filteredLocations
                  .filter(loc => !loc.popular)
                  .map((location, index) => (
                    <button
                      key={index}
                      onClick={() => handleLocationSelect(location.name)}
                      className={`w-full bg-[#010c46] hover:bg-[#010c46]/80 text-left p-4 rounded-lg border transition-colors ${
                        currentLocation === location.name 
                          ? 'border-primary' 
                          : 'border-primary/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-white">{location.name}</p>
                            {currentLocation === location.name && (
                              <span className="caption text-primary bg-primary/10 px-2 py-0.5 rounded">Current</span>
                            )}
                          </div>
                          <p className="caption text-muted-foreground">{location.address}</p>
                        </div>
                        <span className="caption text-primary flex-shrink-0">{location.distance}</span>
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          )}

          {filteredLocations.length === 0 && (
            <div className="text-center py-8">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No locations found</p>
              <p className="caption text-muted-foreground mt-1">Try a different search term</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
