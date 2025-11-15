import { Search, MapPin, Clock, Users, Star, ArrowLeft, Filter, SlidersHorizontal, Navigation, X } from "lucide-react";
import { useState } from "react";
import imgRectangle1 from "figma:asset/44701eaea20a8d60e0757bcaad673980efe21340.png";
import imgRectangle2 from "figma:asset/5983338d99c5efde1ee7c2d69990169d4e3d059b.png";
import svgPaths from "../imports/svg-y4gnn6cvjn";

interface RiderSearchProps {
  onNavigate: (screen: string) => void;
  onSelectCarpool: (carpool: any) => void;
}

function Leaf() {
  return (
    <div className="relative size-[23.992px]" data-name="leaf 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_1063)" id="leaf 1">
          <path d={svgPaths.p297e7f80} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_1063">
            <rect fill="white" height="23.9922" width="23.9922" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

const availableCarpools = [
  {
    id: 1,
    driver: "Sarah Johnson",
    rating: 4.8,
    vehicle: "Ford Explorer",
    from: "Livonia, MI",
    to: "World Headquarters",
    departureTime: "8:30 AM",
    seatsAvailable: 2,
    distance: "0.5 miles away",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  },
  {
    id: 2,
    driver: "Michael Chen",
    rating: 4.9,
    vehicle: "Ford Mach-E",
    from: "Plymouth, MI",
    to: "Product Development Center",
    departureTime: "7:45 AM",
    seatsAvailable: 3,
    distance: "1.2 miles away",
    days: ["Mon", "Wed", "Fri"],
  },
  {
    id: 3,
    driver: "Emily Davis",
    rating: 5.0,
    vehicle: "Ford F-150",
    from: "Canton, MI",
    to: "World Headquarters",
    departureTime: "9:00 AM",
    seatsAvailable: 1,
    distance: "2.1 miles away",
    days: ["Mon", "Tue", "Thu", "Fri"],
  },
  {
    id: 4,
    driver: "James Wilson",
    rating: 4.7,
    vehicle: "Ford Escape",
    from: "Westland, MI",
    to: "Research & Innovation Center",
    departureTime: "8:00 AM",
    seatsAvailable: 2,
    distance: "1.8 miles away",
    days: ["Tue", "Wed", "Thu"],
  },
];

export default function RiderSearch({ onNavigate, onSelectCarpool }: RiderSearchProps) {
  const [destination, setDestination] = useState("World Headquarters");
  const [time, setTime] = useState("8:30 AM");
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [selectedTimeRange, setSelectedTimeRange] = useState<string>("");
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [maxDistance, setMaxDistance] = useState<number>(5);

  const filteredCarpools = availableCarpools.filter((carpool) => {
    // Filter by seats - show carpools with at least the requested number of seats
    if (selectedSeats.length > 0) {
      const maxSeatsNeeded = Math.max(...selectedSeats);
      if (carpool.seatsAvailable < maxSeatsNeeded) {
        return false;
      }
    }
    
    // Filter by time range
    if (selectedTimeRange) {
      const hour = parseInt(carpool.departureTime.split(":")[0]);
      const isPM = carpool.departureTime.includes("PM");
      const time24 = isPM && hour !== 12 ? hour + 12 : hour;
      
      if (selectedTimeRange === "6-7" && (time24 < 6 || time24 >= 7)) return false;
      if (selectedTimeRange === "7-8" && (time24 < 7 || time24 >= 8)) return false;
      if (selectedTimeRange === "8-9" && (time24 < 8 || time24 >= 9)) return false;
      if (selectedTimeRange === "9-10" && (time24 < 9 || time24 >= 10)) return false;
    }
    
    // Filter by days
    if (selectedDays.length > 0) {
      const hasMatchingDay = carpool.days.some(day => selectedDays.includes(day));
      if (!hasMatchingDay) return false;
    }
    
    // Filter by distance
    const distance = parseFloat(carpool.distance);
    if (distance > maxDistance) return false;
    
    return true;
  });

  const clearFilters = () => {
    setSelectedSeats([]);
    setSelectedTimeRange("");
    setSelectedDays([]);
    setMaxDistance(5);
  };

  const activeFilterCount = 
    selectedSeats.length + 
    (selectedTimeRange ? 1 : 0) + 
    selectedDays.length + 
    (maxDistance < 5 ? 1 : 0);

  return (
    <div className="bg-white relative h-screen overflow-hidden flex flex-col" data-name="rider-search">
      {/* Header */}
      <div className="relative h-[80px] w-full flex-shrink-0">
        <img alt="" className="absolute inset-0 object-cover w-full h-full pointer-events-none" src={imgRectangle1} />
        
        {/* Back Button */}
        <button 
          onClick={() => onNavigate("home")}
          className="absolute left-[20px] top-[28px] text-white"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        {/* EcoTrek Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[18px] flex items-center gap-2">
          <div className="flex items-center justify-center rotate-[37.381deg]">
            <Leaf />
          </div>
          <h3 className="text-white">EcoTrek</h3>
        </div>
        
        {/* Ford Logo */}
        <div className="absolute h-[30px] right-[20px] top-[25px] w-[48px]">
          <img alt="" className="w-full h-full object-cover pointer-events-none" src={imgRectangle2} />
        </div>
      </div>

      {/* Search Section */}
      <div className="flex-shrink-0 bg-[#000f5c] p-4 space-y-3">
        <div className="bg-[#010c46] rounded-lg p-3 flex items-center gap-3">
          <MapPin className="w-5 h-5 text-primary" />
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Destination"
            className="flex-1 bg-transparent text-white outline-none"
          />
        </div>
        
        <div className="bg-[#010c46] rounded-lg p-3 flex items-center gap-3">
          <Clock className="w-5 h-5 text-primary" />
          <input
            type="text"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            placeholder="Departure time"
            className="flex-1 bg-transparent text-white outline-none"
          />
        </div>

        <button className="w-full bg-primary text-white rounded-lg p-3 flex items-center justify-center gap-2">
          <Search className="w-5 h-5" />
          <span>Search Carpools</span>
        </button>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto bg-[#000f5c] px-4 pb-24">
        <div className="mb-3 pt-4 flex items-center justify-between">
          <label className="text-white uppercase tracking-wide">
            Available Carpools ({filteredCarpools.length})
          </label>
          <button className="flex items-center gap-1 text-primary relative" onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal className="w-4 h-4" />
            <span className="caption">Filter</span>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Active Filter Tags */}
        {!showFilters && activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedSeats.map((seats) => (
              <span key={`seat-${seats}`} className="caption bg-primary/20 text-primary px-2 py-1 rounded-lg flex items-center gap-1">
                {seats} {seats === 1 ? 'seat' : 'seats'}
                <button onClick={() => setSelectedSeats(prev => prev.filter(s => s !== seats))}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {selectedTimeRange && (
              <span className="caption bg-primary/20 text-primary px-2 py-1 rounded-lg flex items-center gap-1">
                {selectedTimeRange} AM
                <button onClick={() => setSelectedTimeRange('')}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedDays.map((day) => (
              <span key={`day-${day}`} className="caption bg-primary/20 text-primary px-2 py-1 rounded-lg flex items-center gap-1">
                {day}
                <button onClick={() => setSelectedDays(prev => prev.filter(d => d !== day))}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {maxDistance < 5 && (
              <span className="caption bg-primary/20 text-primary px-2 py-1 rounded-lg flex items-center gap-1">
                ≤ {maxDistance} miles
                <button onClick={() => setMaxDistance(5)}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        )}

        {showFilters && (
          <div className="bg-[#010c46] rounded-lg p-4 mb-4 space-y-4">
            {/* Seats Available */}
            <div>
              <label className="caption text-muted-foreground mb-2 block">Seats Available</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((seats) => (
                  <button
                    key={seats}
                    className={`flex-1 py-2.5 px-3 rounded-lg transition-colors text-center caption ${
                      selectedSeats.includes(seats) 
                        ? 'bg-primary text-white' 
                        : 'bg-[#000f5c] text-muted-foreground'
                    }`}
                    onClick={() => setSelectedSeats((prev) => 
                      prev.includes(seats) ? prev.filter((s) => s !== seats) : [...prev, seats]
                    )}
                  >
                    {seats} {seats === 1 ? 'seat' : 'seats'}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Range */}
            <div>
              <label className="caption text-muted-foreground mb-2 block">Departure Time</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: '6-7', label: '6-7 AM' },
                  { value: '7-8', label: '7-8 AM' },
                  { value: '8-9', label: '8-9 AM' },
                  { value: '9-10', label: '9-10 AM' }
                ].map((time) => (
                  <button
                    key={time.value}
                    className={`py-2.5 px-3 rounded-lg transition-colors text-center caption ${
                      selectedTimeRange === time.value 
                        ? 'bg-primary text-white' 
                        : 'bg-[#000f5c] text-muted-foreground'
                    }`}
                    onClick={() => setSelectedTimeRange((prev) => 
                      prev === time.value ? '' : time.value
                    )}
                  >
                    {time.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Days */}
            <div>
              <label className="caption text-muted-foreground mb-2 block">Days of Week</label>
              <div className="flex items-center gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
                  <button
                    key={day}
                    className={`flex-1 py-2.5 px-2 rounded-lg transition-colors text-center caption ${
                      selectedDays.includes(day) 
                        ? 'bg-primary text-white' 
                        : 'bg-[#000f5c] text-muted-foreground'
                    }`}
                    onClick={() => setSelectedDays((prev) => 
                      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
                    )}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Distance */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="caption text-muted-foreground">Max Distance</label>
                <span className="caption text-primary">{maxDistance} miles</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={maxDistance}
                onChange={(e) => setMaxDistance(parseInt(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            {/* Actions */}
            {activeFilterCount > 0 && (
              <div className="flex items-center justify-between pt-2 border-t border-[#000f5c]">
                <button
                  className="caption text-red-400 flex items-center gap-1"
                  onClick={clearFilters}
                >
                  <X className="w-3 h-3" />
                  Clear all
                </button>
                <span className="caption text-muted-foreground">
                  {activeFilterCount} active
                </span>
              </div>
            )}
          </div>
        )}

        <div className="space-y-3">
          {filteredCarpools.map((carpool) => (
            <button
              key={carpool.id}
              onClick={() => {
                onSelectCarpool(carpool);
                onNavigate("carpool-details");
              }}
              className="w-full bg-[#010c46] rounded-lg p-4 text-left"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-white">{carpool.driver}</p>
                  <p className="caption text-muted-foreground mt-1">{carpool.vehicle}</p>
                </div>
                <div className="text-right">
                  <p className="caption text-muted-foreground uppercase">{carpool.distance}</p>
                </div>
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="caption text-muted-foreground">From:</span>
                  <span className="caption text-white">{carpool.from}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-green-500" />
                  <span className="caption text-muted-foreground">To:</span>
                  <span className="caption text-white">{carpool.to}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="caption text-white">{carpool.departureTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-green-500" />
                  <span className="caption text-green-500">{carpool.seatsAvailable} seats</span>
                </div>
              </div>

              <div className="flex gap-1 mt-3">
                {carpool.days.map((day) => (
                  <span key={day} className="caption bg-primary/20 text-primary px-2 py-1 rounded">
                    {day}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}