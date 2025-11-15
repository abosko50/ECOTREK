import { Plus, MapPin, Clock, Users, Calendar, Edit2, Check, X, AlertCircle, ChevronRight, Car } from "lucide-react";
import imgRectangle1 from "figma:asset/44701eaea20a8d60e0757bcaad673980efe21340.png";
import imgRectangle2 from "figma:asset/5983338d99c5efde1ee7c2d69990169d4e3d059b.png";
import svgPaths from "../imports/svg-y4gnn6cvjn";
import { useState } from "react";
import RiderProfileModal from "./RiderProfileModal";

interface DriveProps {
  onNavigate: (screen: string) => void;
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

const myActiveCarpool = {
  id: 1,
  route: {
    from: "Livonia, MI",
    to: "World Headquarters, Dearborn"
  },
  schedule: {
    days: ["Mon", "Thu", "Fri"],
    morningTime: "8:15 AM",
    eveningTime: "5:00 PM"
  },
  vehicle: {
    make: "Ford Mach-E",
    color: "Sand",
    plate: "EXJ 28DH"
  },
  capacity: 4,
  currentRiders: 1,
  notes: "Happy to drop off at nearby buildings! I have 3 available seats."
};

const pendingRequests = [
  { id: 1, name: "Justin Miller", avatar: "JM", requestedDate: "Nov 18" },
  { id: 2, name: "Karen Lasher", avatar: "KL", requestedDate: "Nov 18" },
  { id: 3, name: "Hannah Ramer", avatar: "HR", requestedDate: "Nov 17" },
];

const currentRiders = [
  { id: 4, name: "Trenton Taylor", avatar: "TT", joinedDate: "2 weeks ago" },
];

export default function Drive({ onNavigate }: DriveProps) {
  const [activeTab, setActiveTab] = useState<"active" | "create">("active");
  const [showRequests, setShowRequests] = useState(true);
  const [selectedRider, setSelectedRider] = useState<number | null>(null);

  // Mock rider profiles - in a real app, this would come from an API
  const riderProfiles = {
    1: {
      id: 1,
      name: "Justin Miller",
      avatar: "JM",
      department: "Manufacturing Operations",
      workLocation: "Product Development Center, Dearborn",
      cdsid: "jmiller54",
      verified: true,
      joinedDate: "October 2024",
      pickupLocation: "Canton, MI (near Ford Rd & I-275)",
      workSchedule: {
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        preferredArrival: "8:00 AM",
        preferredDeparture: "5:00 PM"
      },
      preferences: {
        quietRide: false,
        musicOk: true,
        conversational: true,
        flexible: true
      },
      bio: "Looking for a reliable carpool to save on gas and reduce my carbon footprint. Happy to share driving duties if needed!"
    },
    2: {
      id: 2,
      name: "Karen Lasher",
      avatar: "KL",
      department: "Engineering - Electrical",
      workLocation: "Product Development Center, Dearborn",
      cdsid: "klasher12",
      verified: true,
      joinedDate: "September 2024",
      pickupLocation: "Livonia, MI (near I-96 & Newburgh)",
      workSchedule: {
        days: ["Mon", "Thu", "Fri"],
        preferredArrival: "8:30 AM",
        preferredDeparture: "5:00 PM"
      },
      preferences: {
        quietRide: true,
        musicOk: false,
        conversational: false,
        flexible: false
      },
      bio: "Prefer quiet commutes to catch up on podcasts or prep for the day. Very punctual and reliable."
    },
    3: {
      id: 3,
      name: "Hannah Ramer",
      avatar: "HR",
      department: "Supply Chain Management",
      workLocation: "World Headquarters, Dearborn",
      cdsid: "hramer89",
      verified: true,
      joinedDate: "November 2024",
      pickupLocation: "Westland, MI (near Wayne Rd & I-94)",
      workSchedule: {
        days: ["Mon", "Tue", "Thu", "Fri"],
        preferredArrival: "8:15 AM",
        preferredDeparture: "4:45 PM"
      },
      preferences: {
        quietRide: false,
        musicOk: true,
        conversational: true,
        flexible: true
      },
      bio: "New to the area and looking to meet fellow Ford employees. Flexible with schedule and happy to contribute to gas costs!"
    },
    4: {
      id: 4,
      name: "Trenton Taylor",
      avatar: "TT",
      department: "Quality Assurance",
      workLocation: "World Headquarters, Dearborn",
      cdsid: "ttaylor7",
      verified: true,
      joinedDate: "October 2024",
      pickupLocation: "Livonia, MI (near 7 Mile & Farmington)",
      workSchedule: {
        days: ["Mon", "Thu", "Fri"],
        preferredArrival: "8:15 AM",
        preferredDeparture: "5:00 PM"
      },
      preferences: {
        quietRide: false,
        musicOk: true,
        conversational: true,
        flexible: true
      },
      bio: "Regular carpooler for 2 weeks now. Enjoy meeting new people and sharing the commute. Always on time and respectful!"
    }
  };

  return (
    <div className="bg-white relative h-screen overflow-hidden flex flex-col" data-name="drive">
      {/* Header */}
      <div className="relative h-[80px] w-full flex-shrink-0">
        <img alt="" className="absolute inset-0 object-cover w-full h-full pointer-events-none" src={imgRectangle1} />
        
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

      {/* Tabs */}
      <div className="flex-shrink-0 bg-[#000f5c] px-4 pt-4">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("active")}
            className={`flex-1 py-3 px-4 rounded-lg transition-colors flex items-center justify-center ${
              activeTab === "active" ? "bg-primary text-white" : "bg-[#010c46] text-muted-foreground"
            }`}
          >
            <span>My Carpool</span>
          </button>
          <button
            onClick={() => setActiveTab("create")}
            className={`flex-1 py-3 px-4 rounded-lg transition-colors flex items-center justify-center ${
              activeTab === "create" ? "bg-primary text-white" : "bg-[#010c46] text-muted-foreground"
            }`}
          >
            <span>Create New</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-[#000f5c] pb-20">
        {activeTab === "active" ? (
          <div className="p-4 space-y-4">
            {/* Active Carpool Card */}
            <div className="bg-[#010c46] rounded-lg overflow-hidden">
              <div className="p-4 border-b border-white/10">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <label className="text-white uppercase tracking-wide block mb-1">Active Carpool</label>
                    <p className="caption text-muted-foreground">Driver Mode</p>
                  </div>
                  <button className="text-primary flex items-center gap-1">
                    <Edit2 className="w-4 h-4" />
                    <span className="caption">Edit</span>
                  </button>
                </div>
                
                {/* Route */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <p className="caption text-muted-foreground">Pickup</p>
                      <p className="text-white">{myActiveCarpool.route.from}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MapPin className="w-3 h-3 text-green-500" />
                    </div>
                    <div>
                      <p className="caption text-muted-foreground">Destination</p>
                      <p className="text-white">{myActiveCarpool.route.to}</p>
                    </div>
                  </div>
                </div>

                {/* Schedule Days */}
                <div className="mb-4">
                  <label className="caption text-muted-foreground block mb-2">Active Days</label>
                  <div className="flex gap-2">
                    {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => {
                      const isActive = myActiveCarpool.schedule.days.includes(day);
                      return (
                        <div
                          key={day}
                          className={`flex-1 py-2 px-2 rounded-lg flex items-center justify-center ${
                            isActive ? "bg-primary/20 text-primary" : "bg-[#000f5c] text-muted-foreground"
                          }`}
                        >
                          <span className="caption">{day}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Times */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <div>
                      <p className="caption text-muted-foreground">Morning</p>
                      <p className="text-white">{myActiveCarpool.schedule.morningTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <div>
                      <p className="caption text-muted-foreground">Evening</p>
                      <p className="text-white">{myActiveCarpool.schedule.eveningTime}</p>
                    </div>
                  </div>
                </div>

                {/* Vehicle & Capacity */}
                <div className="bg-[#000f5c] rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Car className="w-4 h-4 text-primary" />
                      <span className="text-white">{myActiveCarpool.vehicle.make} - {myActiveCarpool.vehicle.color}</span>
                    </div>
                    <span className="caption text-muted-foreground">{myActiveCarpool.vehicle.plate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="text-white">{myActiveCarpool.currentRiders}/{myActiveCarpool.capacity} seats filled</span>
                  </div>
                </div>

                {/* Driver Notes */}
                <div>
                  <p className="caption text-muted-foreground mb-1">Driver Notes</p>
                  <p className="text-white">{myActiveCarpool.notes}</p>
                </div>
              </div>
            </div>

            {/* Pending Requests */}
            {pendingRequests.length > 0 && (
              <div className="bg-[#010c46] rounded-lg overflow-hidden">
                <button
                  onClick={() => setShowRequests(!showRequests)}
                  className="w-full p-4 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-2">
                    <label className="text-white uppercase tracking-wide">Ride Requests</label>
                    <div className="bg-destructive rounded-full w-6 h-6 flex items-center justify-center">
                      <span className="caption text-white">{pendingRequests.length}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${showRequests ? "rotate-90" : ""}`} />
                </button>

                {showRequests && (
                  <div className="border-t border-white/10">
                    {pendingRequests.map((request, index) => (
                      <div
                        key={request.id}
                        className={`p-4 flex items-center gap-3 ${
                          index !== pendingRequests.length - 1 ? "border-b border-white/10" : ""
                        }`}
                      >
                        <button
                          onClick={() => setSelectedRider(request.id)}
                          className="bg-primary rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 hover:bg-primary/80 transition-colors"
                        >
                          <span className="caption text-white">{request.avatar}</span>
                        </button>
                        <button
                          onClick={() => setSelectedRider(request.id)}
                          className="flex-1 text-left hover:opacity-80 transition-opacity"
                        >
                          <p className="text-white">{request.name}</p>
                          <p className="caption text-muted-foreground">Requested {request.requestedDate}</p>
                        </button>
                        <div className="flex gap-2">
                          <button 
                            className="p-2 rounded-lg bg-green-500/20 text-green-500 hover:bg-green-500/30 transition-colors"
                            onClick={(e) => {
                              e.stopPropagation();
                              // Handle approve logic here
                            }}
                          >
                            <Check className="w-5 h-5" />
                          </button>
                          <button 
                            className="p-2 rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors"
                            onClick={(e) => {
                              e.stopPropagation();
                              // Handle decline logic here
                            }}
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Current Riders */}
            <div className="bg-[#010c46] rounded-lg overflow-hidden">
              <div className="p-4 border-b border-white/10">
                <label className="text-white uppercase tracking-wide block">Current Riders</label>
              </div>
              <div>
                {currentRiders.map((rider) => (
                  <div key={rider.id} className="p-4 flex items-center gap-3">
                    <button
                      onClick={() => setSelectedRider(rider.id)}
                      className="bg-primary rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 hover:bg-primary/80 transition-colors"
                    >
                      <span className="caption text-white">{rider.avatar}</span>
                    </button>
                    <button
                      onClick={() => setSelectedRider(rider.id)}
                      className="flex-1 text-left hover:opacity-80 transition-opacity"
                    >
                      <p className="text-white">{rider.name}</p>
                      <p className="caption text-muted-foreground">Riding since {rider.joinedDate}</p>
                    </button>
                    <button className="text-destructive caption">Remove</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          // Create New Carpool Form
          <div className="p-4 space-y-4">
            <div className="bg-[#010c46] rounded-lg p-4">
              <div className="flex items-start gap-3 mb-4">
                <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white mb-1">Create a Carpool</p>
                  <p className="caption text-muted-foreground">
                    Set up your carpool details and start helping fellow Ford employees commute together.
                  </p>
                </div>
              </div>
            </div>

            {/* Route Section */}
            <div className="bg-[#010c46] rounded-lg p-4">
              <label className="text-white uppercase tracking-wide block mb-3">Route</label>
              
              <div className="space-y-3">
                <div>
                  <label className="caption text-muted-foreground block mb-2">Pickup Location</label>
                  <div className="bg-[#000f5c] rounded-lg p-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <input
                      type="text"
                      placeholder="Enter pickup location"
                      className="flex-1 bg-transparent text-white outline-none placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label className="caption text-muted-foreground block mb-2">Destination</label>
                  <div className="bg-[#000f5c] rounded-lg p-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-green-500" />
                    <select className="flex-1 bg-transparent text-white outline-none">
                      <option value="">Select Ford location</option>
                      <option value="whq">World Headquarters, Dearborn</option>
                      <option value="rouge">Rouge Electric Vehicle Center</option>
                      <option value="product">Product Development Center</option>
                      <option value="flatrock">Flat Rock Assembly Plant</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Schedule Section */}
            <div className="bg-[#010c46] rounded-lg p-4">
              <label className="text-white uppercase tracking-wide block mb-3">Schedule</label>
              
              <div className="mb-4">
                <label className="caption text-muted-foreground block mb-2">Active Days</label>
                <div className="flex gap-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                    <button
                      key={day}
                      className="flex-1 h-12 rounded-lg bg-[#000f5c] text-muted-foreground hover:bg-primary hover:text-white transition-colors flex items-center justify-center"
                    >
                      <span className="caption">{day}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="caption text-muted-foreground block mb-2">Morning Departure</label>
                  <div className="bg-[#000f5c] rounded-lg p-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <input
                      type="time"
                      className="flex-1 bg-transparent text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="caption text-muted-foreground block mb-2">Evening Departure</label>
                  <div className="bg-[#000f5c] rounded-lg p-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <input
                      type="time"
                      className="flex-1 bg-transparent text-white outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Vehicle & Capacity Section */}
            <div className="bg-[#010c46] rounded-lg p-4">
              <label className="text-white uppercase tracking-wide block mb-3">Vehicle & Capacity</label>
              
              <div className="space-y-3">
                <div>
                  <label className="caption text-muted-foreground block mb-2">Available Seats</label>
                  <div className="bg-[#000f5c] rounded-lg p-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <select className="flex-1 bg-transparent text-white outline-none">
                      <option value="">Select seats</option>
                      <option value="1">1 seat</option>
                      <option value="2">2 seats</option>
                      <option value="3">3 seats</option>
                      <option value="4">4 seats</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="caption text-muted-foreground block mb-2">Driver Notes (optional)</label>
                  <textarea
                    placeholder="Add any notes for potential riders..."
                    className="w-full bg-[#000f5c] rounded-lg p-3 text-white outline-none placeholder:text-muted-foreground min-h-[80px] resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Action Button */}
            <button className="w-full bg-primary text-white rounded-lg p-4 flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" />
              <span>Create Carpool</span>
            </button>
          </div>
        )}
      </div>

      {/* Rider Profile Modal */}
      {selectedRider !== null && (
        <RiderProfileModal
          isOpen={true}
          onClose={() => setSelectedRider(null)}
          profile={riderProfiles[selectedRider as keyof typeof riderProfiles]}
          onApprove={() => {
            // Handle approve logic
            console.log("Approved rider:", selectedRider);
            setSelectedRider(null);
          }}
          onDecline={() => {
            // Handle decline logic
            console.log("Declined rider:", selectedRider);
            setSelectedRider(null);
          }}
          showActions={true}
        />
      )}
    </div>
  );
}