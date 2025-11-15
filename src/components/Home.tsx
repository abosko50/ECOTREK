import { Car, Bus, Train, Plus, Link as LinkIcon, Heart, TrendingUp, Leaf as LeafIcon, MapPin, DollarSign, Clock, Users, Bell, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import imgRectangle1 from "figma:asset/44701eaea20a8d60e0757bcaad673980efe21340.png";
import imgRectangle2 from "figma:asset/5983338d99c5efde1ee7c2d69990169d4e3d059b.png";
import svgPaths from "../imports/svg-y4gnn6cvjn";
import RideRequestsModal from "./RideRequestsModal";
import TransitDetails from "./TransitDetails";
import ChangeLocationModal from "./ChangeLocationModal";

interface HomeProps {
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

function ProfileIcon() {
  return (
    <div className="size-[23.76px]" data-name="Profile-Grey 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_1057)" id="Profile-Grey 1">
          <path d={svgPaths.p1a737b00} id="Vector" stroke="var(--stroke-0, white)" strokeMiterlimit="10" />
          <path d={svgPaths.p2f11f00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p37397f00} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p35e78e00} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_1_1057">
            <rect fill="white" height="23.76" width="23.76" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

const yourCarpools = [
  {
    id: 8,
    day: "MON, THU, FRI",
    days: ["MON", "THU", "FRI"],
    from: "Livonia",
    to: "WHQ",
    driver: "John Anderson", // Current user
    driverCdsid: "janders2",
    vehicle: "Ford Mach-E - Sand",
    departureTime: "8:15 AM",
    availableSeats: 3,
    seatsAvailable: 3,
    rating: 4.9,
    color: "bg-green-600",
    isDriver: true,
    currentRiders: 1,
    pendingRequests: 3,
    verified: true
  },
  {
    id: 1,
    day: "MON - THURS",
    days: ["MON", "TUE", "WED", "THU"],
    from: "Livonia",
    to: "PDC",
    driver: "Sarah Johnson",
    driverCdsid: "sjohns89",
    vehicle: "2023 Ford Escape",
    departureTime: "7:30 AM",
    availableSeats: 2,
    seatsAvailable: 2,
    rating: 4.8,
    color: "bg-blue-600",
    isDriver: false, // User is a rider
    verified: true
  },
  {
    id: 2,
    day: "WED - FRI",
    days: ["WED", "THU", "FRI"],
    from: "Livonia",
    to: "WHQ",
    driver: "Michael Chen",
    driverCdsid: "mchen17",
    vehicle: "2024 Ford Explorer",
    departureTime: "8:00 AM",
    availableSeats: 1,
    seatsAvailable: 1,
    rating: 4.9,
    color: "bg-purple-600",
    isDriver: false, // User is a rider
    verified: true
  },
];

const suggestedCarpools = [
  {
    id: 3,
    day: "MON - THURS",
    days: ["MON", "TUE", "WED", "THU"],
    from: "Livonia",
    to: "RTC",
    driver: "Emily Rodriguez",
    vehicle: "2023 Ford Edge",
    departureTime: "7:45 AM",
    availableSeats: 3,
    seatsAvailable: 3,
    rating: 4.7,
    color: "bg-green-600"
  },
  {
    id: 4,
    day: "MON - TUES",
    days: ["MON", "TUE"],
    from: "Livonia",
    to: "B2",
    driver: "David Kim",
    vehicle: "2024 F-150",
    departureTime: "7:15 AM",
    availableSeats: 2,
    seatsAvailable: 2,
    rating: 4.6,
    color: "bg-orange-600"
  },
  {
    id: 5,
    day: "THURSDAY",
    days: ["THU"],
    from: "Plymouth",
    to: "WHQ",
    driver: "Jessica Park",
    vehicle: "2023 Mustang Mach-E",
    departureTime: "8:15 AM",
    availableSeats: 1,
    seatsAvailable: 1,
    rating: 4.9,
    color: "bg-pink-600"
  },
  {
    id: 6,
    day: "FRIDAY",
    days: ["FRI"],
    from: "Dearborn Heights",
    to: "Wagner East",
    driver: "Robert Martinez",
    vehicle: "2024 Ford Bronco",
    departureTime: "7:00 AM",
    availableSeats: 3,
    seatsAvailable: 3,
    rating: 4.8,
    color: "bg-indigo-600"
  },
  {
    id: 7,
    day: "WED - FRI",
    days: ["WED", "THU", "FRI"],
    from: "Brighton",
    to: "WHQ",
    driver: "Amanda Li",
    vehicle: "2023 Ford Explorer",
    departureTime: "7:30 AM",
    availableSeats: 2,
    seatsAvailable: 2,
    rating: 4.7,
    color: "bg-teal-600"
  },
];

const busRoutes = [
  {
    id: 1,
    name: "Route 240",
    destination: "Ford World Headquarters",
    duration: "35 min",
    nextArrival: "8:15 AM",
    stops: 12,
  },
  {
    id: 2,
    name: "Route 125",
    destination: "Product Development Center",
    duration: "28 min",
    nextArrival: "8:30 AM",
    stops: 9,
  },
  {
    id: 3,
    name: "Route 460",
    destination: "Research & Innovation Center",
    duration: "42 min",
    nextArrival: "8:45 AM",
    stops: 15,
  },
];

const trainRoutes = [
  {
    id: 1,
    name: "Amtrak Wolverine",
    destination: "Dearborn Station → WHQ",
    duration: "22 min",
    nextDeparture: "7:45 AM",
    transfers: 0,
  },
  {
    id: 2,
    name: "SMART Commuter",
    destination: "Detroit → Ford Campus",
    duration: "31 min",
    nextDeparture: "8:00 AM",
    transfers: 1,
  },
  {
    id: 3,
    name: "QLine + Shuttle",
    destination: "Downtown → PDC",
    duration: "38 min",
    nextDeparture: "8:15 AM",
    transfers: 1,
  },
];

type TransportMode = "carpool" | "bus" | "train";

const pendingRideRequests = [
  { id: 1, name: "Justin Miller", avatar: "JM", requestedDate: "Nov 18" },
  { id: 2, name: "Karen Lasher", avatar: "KL", requestedDate: "Nov 18" },
  { id: 3, name: "Hannah Ramer", avatar: "HR", requestedDate: "Nov 17" },
];

export default function Home({ onNavigate, onSelectCarpool }: HomeProps) {
  const [activeMode, setActiveMode] = useState<TransportMode>("carpool");
  const [showRequestsModal, setShowRequestsModal] = useState(false);
  const [selectedTransitRoute, setSelectedTransitRoute] = useState<any>(null);
  const [transitDetailsType, setTransitDetailsType] = useState<"bus" | "train">("bus");
  const [showChangeLocationModal, setShowChangeLocationModal] = useState(false);
  const [currentLocation, setCurrentLocation] = useState("Livonia, MI");

  // Helper function to get initials from name
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="bg-white relative h-screen overflow-y-auto" data-name="home">
      {/* Header */}
      <div className="relative h-[80px] w-full">
        <img alt="" className="absolute inset-0 object-cover w-full h-full pointer-events-none" src={imgRectangle1} />
        
        {/* Ford Logo */}
        <div className="absolute h-[41px] left-[32px] top-[20px] w-[66px]">
          <img alt="" className="w-full h-full object-cover pointer-events-none" src={imgRectangle2} />
        </div>
        
        {/* EcoTrek Logo */}
        <div className="absolute left-[117px] top-[18px] flex items-center gap-2">
          <div className="flex items-center justify-center rotate-[37.381deg]">
            <Leaf />
          </div>
          <h3 className="text-white">EcoTrek</h3>
        </div>
        
        {/* Profile Icon */}
        <button 
          onClick={() => onNavigate("profile")}
          className="absolute right-[20px] top-[29px]"
        >
          <ProfileIcon />
        </button>
      </div>

      {/* Map Preview */}
      <div className="relative h-[60px] bg-gradient-to-br from-[#010c46] to-[#000f5c] overflow-hidden flex items-center px-5">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          <div>
            <p className="caption text-muted-foreground">Current Location</p>
            <p className="text-white">{currentLocation}</p>
          </div>
        </div>
        <button 
          onClick={() => setShowChangeLocationModal(true)}
          className="ml-auto text-primary caption relative group overflow-hidden px-3 py-1.5 rounded-lg border border-primary/30 transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
        >
          <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5">Change</span>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
        </button>
      </div>

      {/* Main Content */}
      <div className="bg-[#000f5c] min-h-[calc(100vh-140px)] p-5 pb-24">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          <div className="bg-[#010c46] rounded-lg p-3 text-center border border-primary/20">
            <div className="flex items-center justify-center mb-1">
              <LeafIcon className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-white mb-1">124 kg</p>
            <p className="caption text-muted-foreground">CO₂ Saved</p>
          </div>
          <div className="bg-[#010c46] rounded-lg p-3 text-center border border-primary/20">
            <div className="flex items-center justify-center mb-1">
              <Car className="w-4 h-4 text-primary" />
            </div>
            <p className="text-white mb-1">42</p>
            <p className="caption text-muted-foreground">Total Trips</p>
          </div>
          <div className="bg-[#010c46] rounded-lg p-3 text-center border border-primary/20">
            <div className="flex items-center justify-center mb-1">
              <DollarSign className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-white mb-1">$186</p>
            <p className="caption text-muted-foreground">Saved</p>
          </div>
        </div>

        {/* Transport Mode Tabs - Horizontal Pills */}
        <div className="flex items-center gap-2 mb-6 bg-[#010c46] rounded-lg p-2">
          <button 
            className={`flex-1 rounded-lg py-2 px-3 flex items-center justify-center gap-2 transition-colors ${
              activeMode === "carpool" ? "bg-primary text-white" : "text-muted-foreground hover:text-white"
            }`}
            onClick={() => setActiveMode("carpool")}
          >
            <Car className="w-4 h-4" />
            <span className="caption">Carpool</span>
          </button>
          <button 
            className={`flex-1 rounded-lg py-2 px-3 flex items-center justify-center gap-2 transition-colors ${
              activeMode === "bus" ? "bg-primary text-white" : "text-muted-foreground hover:text-white"
            }`}
            onClick={() => setActiveMode("bus")}
          >
            <Bus className="w-4 h-4" />
            <span className="caption">Bus</span>
          </button>
          <button 
            className={`flex-1 rounded-lg py-2 px-3 flex items-center justify-center gap-2 transition-colors ${
              activeMode === "train" ? "bg-primary text-white" : "text-muted-foreground hover:text-white"
            }`}
            onClick={() => setActiveMode("train")}
          >
            <Train className="w-4 h-4" />
            <span className="caption">Train</span>
          </button>
        </div>

        {/* Carpool Mode Content */}
        {activeMode === "carpool" && (
          <>
            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button 
                onClick={() => onNavigate("driver-view")}
                className="bg-[#010c46] rounded-lg p-4 flex flex-col items-center gap-2 text-white border border-primary/30"
              >
                <Plus className="w-6 h-6" />
                <span className="caption">Create Carpool</span>
              </button>
              <button 
                onClick={() => onNavigate("rider-search")}
                className="bg-[#010c46] rounded-lg p-4 flex flex-col items-center gap-2 text-white border border-primary/30"
              >
                <LinkIcon className="w-6 h-6" />
                <span className="caption">Join a carpool</span>
              </button>
            </div>

            {/* Your Carpools */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-white fill-white" />
                  <label className="text-white uppercase tracking-wide">Your Carpools</label>
                </div>
                {yourCarpools.some(c => c.isDriver && c.pendingRequests && c.pendingRequests > 0) && (
                  <button 
                    onClick={() => setShowRequestsModal(true)}
                    className="relative group"
                  >
                    <div className="bg-[#010c46] rounded-full p-2 border-2 border-destructive transition-all duration-300 group-hover:bg-destructive group-hover:scale-110 group-hover:rotate-12">
                      <Bell className="w-5 h-5 text-white animate-pulse group-hover:animate-none" />
                    </div>
                    <div className="absolute -top-1 -right-1 bg-destructive rounded-full w-5 h-5 flex items-center justify-center border-2 border-[#000f5c] transition-all duration-300 group-hover:scale-125 group-hover:bg-white group-hover:text-destructive">
                      <span className="text-white text-[10px] group-hover:text-destructive">
                        {yourCarpools.find(c => c.isDriver)?.pendingRequests}
                      </span>
                    </div>
                  </button>
                )}
              </div>
              
              <div className="space-y-3">
                {yourCarpools.map((carpool) => (
                  <button
                    key={carpool.id}
                    onClick={() => {
                      if (carpool.isDriver) {
                        onNavigate("driver-view");
                      } else {
                        onSelectCarpool(carpool);
                        onNavigate("carpool-details");
                      }
                    }}
                    className="w-full bg-[#010c46] rounded-lg p-4 text-left border border-primary/20 relative"
                  >
                    {/* Subtle Role Badge */}
                    <div className={`absolute top-3 right-3 ${
                      carpool.isDriver ? 'bg-primary/10 text-primary' : 'bg-green-500/10 text-green-500'
                    } px-2 py-0.5 rounded`}>
                      <span className="caption">{carpool.isDriver ? 'Driver' : 'Rider'}</span>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      {/* Driver Avatar with Initials */}
                      <div className={`${carpool.color} rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0`}>
                        <span className="text-white caption">{getInitials(carpool.driver)}</span>
                      </div>
                      
                      <div className="flex-1 min-w-0 pr-16">
                        {/* Route - More Prominent */}
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                          <p className="text-white">{carpool.from} → {carpool.to}</p>
                        </div>
                        
                        {/* Driver Name - Only show for rider carpools */}
                        {!carpool.isDriver && (
                          <p className="caption text-muted-foreground mb-2">Driver: {carpool.driver}</p>
                        )}
                        
                        {/* Time, Days & Seats Info */}
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-primary" />
                            <span className="caption text-primary">{carpool.departureTime}</span>
                          </div>
                          <span className="caption text-muted-foreground">•</span>
                          <span className="caption text-muted-foreground uppercase">{carpool.day}</span>
                          {carpool.isDriver && (
                            <>
                              <span className="caption text-muted-foreground">•</span>
                              <div className="flex items-center gap-1">
                                <Users className="w-3 h-3 text-green-500" />
                                <span className="caption text-green-500">{carpool.currentRiders}/{carpool.availableSeats} riders</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Suggested Carpools */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Car className="w-4 h-4 text-white" />
                <label className="text-white uppercase tracking-wide">Suggested Carpools</label>
              </div>
              
              <div className="space-y-3">
                {suggestedCarpools.map((carpool) => (
                  <button
                    key={carpool.id}
                    onClick={() => onNavigate("rider-search")}
                    className="w-full bg-[#010c46] rounded-lg p-4 text-left border border-primary/20"
                  >
                    <div className="flex items-start gap-3">
                      {/* Driver Avatar with Initials */}
                      <div className={`${carpool.color} rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0`}>
                        <span className="text-white caption">{getInitials(carpool.driver)}</span>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        {/* Route - More Prominent */}
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                          <p className="text-white">{carpool.from} → {carpool.to}</p>
                        </div>
                        
                        {/* Driver Name */}
                        <p className="caption text-muted-foreground mb-2">Driver: {carpool.driver}</p>
                        
                        {/* Time, Days & Seats Info */}
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-primary" />
                            <span className="caption text-primary">{carpool.departureTime}</span>
                          </div>
                          <span className="caption text-muted-foreground">•</span>
                          <span className="caption text-muted-foreground uppercase">{carpool.day}</span>
                          <span className="caption text-muted-foreground">•</span>
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3 text-green-500" />
                            <span className="caption text-green-500">{carpool.availableSeats} seats</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Bus Mode Content */}
        {activeMode === "bus" && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Bus className="w-4 h-4 text-white" />
              <label className="text-white uppercase tracking-wide">Available Bus Routes near Livonia</label>
            </div>
            
            <div className="space-y-3">
              {busRoutes.map((route) => (
                <button
                  key={route.id}
                  onClick={() => {
                    setSelectedTransitRoute(route);
                    setTransitDetailsType("bus");
                  }}
                  className="w-full bg-[#010c46] rounded-lg p-4 border border-primary/20 hover:bg-[#010c46]/80 transition-colors text-left"
                >
                  <div className="flex items-start gap-3">
                    <div className="bg-orange-600 rounded-full p-3 flex-shrink-0">
                      <Bus className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-white">{route.name}</p>
                          <p className="caption text-muted-foreground">{route.destination}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 mt-3">
                        <div className="bg-[#000f5c] rounded-lg p-2 text-center">
                          <p className="caption text-muted-foreground">Duration</p>
                          <p className="text-white">{route.duration}</p>
                        </div>
                        <div className="bg-[#000f5c] rounded-lg p-2 text-center">
                          <p className="caption text-muted-foreground">Next Bus</p>
                          <p className="text-white">{route.nextArrival}</p>
                        </div>
                        <div className="bg-[#000f5c] rounded-lg p-2 text-center">
                          <p className="caption text-muted-foreground">Stops</p>
                          <p className="text-white">{route.stops}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 bg-[#010c46]/50 rounded-lg p-4 border border-primary/20">
              <p className="caption text-muted-foreground mb-1">💡 Tip</p>
              <p className="text-white">All routes connect to major Ford facilities. Show your employee badge for free rides.</p>
            </div>
          </div>
        )}

        {/* Train Mode Content */}
        {activeMode === "train" && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Train className="w-4 h-4 text-white" />
              <label className="text-white uppercase tracking-wide">Available Train Routes near Livonia</label>
            </div>
            
            <div className="space-y-3">
              {trainRoutes.map((route) => (
                <button
                  key={route.id}
                  onClick={() => {
                    setSelectedTransitRoute(route);
                    setTransitDetailsType("train");
                  }}
                  className="w-full bg-[#010c46] rounded-lg p-4 border border-primary/20 hover:bg-[#010c46]/80 transition-colors text-left"
                >
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-600 rounded-full p-3 flex-shrink-0">
                      <Train className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-white">{route.name}</p>
                          <p className="caption text-muted-foreground">{route.destination}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 mt-3">
                        <div className="bg-[#000f5c] rounded-lg p-2 text-center">
                          <p className="caption text-muted-foreground">Duration</p>
                          <p className="text-white">{route.duration}</p>
                        </div>
                        <div className="bg-[#000f5c] rounded-lg p-2 text-center">
                          <p className="caption text-muted-foreground">Departs</p>
                          <p className="text-white">{route.nextDeparture}</p>
                        </div>
                        <div className="bg-[#000f5c] rounded-lg p-2 text-center">
                          <p className="caption text-muted-foreground">Transfers</p>
                          <p className="text-white">{route.transfers}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 bg-[#010c46]/50 rounded-lg p-4 border border-primary/20">
              <p className="caption text-muted-foreground mb-1">💡 Tip</p>
              <p className="text-white">Ford provides shuttle service from train stations to campus. Check the EcoTrek app for shuttle schedules.</p>
            </div>
          </div>
        )}
      </div>

      {/* Ride Requests Modal */}
      <RideRequestsModal
        isOpen={showRequestsModal}
        onClose={() => setShowRequestsModal(false)}
        onNavigateToDrive={() => onNavigate("driver-view")}
        requests={pendingRideRequests}
      />

      {/* Transit Details Modal */}
      <TransitDetails
        isOpen={selectedTransitRoute !== null}
        onClose={() => setSelectedTransitRoute(null)}
        route={selectedTransitRoute}
        type={transitDetailsType}
      />

      {/* Change Location Modal */}
      <ChangeLocationModal
        isOpen={showChangeLocationModal}
        onClose={() => setShowChangeLocationModal(false)}
        currentLocation={currentLocation}
        onLocationChange={(newLocation) => {
          setCurrentLocation(newLocation);
        }}
      />
    </div>
  );
}