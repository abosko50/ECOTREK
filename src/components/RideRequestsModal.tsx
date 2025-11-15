import { X, Check, AlertCircle, ChevronRight } from "lucide-react";
import { useState } from "react";
import RiderProfileModal from "./RiderProfileModal";

interface RideRequest {
  id: number;
  name: string;
  avatar: string;
  requestedDate: string;
}

interface RideRequestsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToDrive: () => void;
  requests: RideRequest[];
}

export default function RideRequestsModal({ 
  isOpen, 
  onClose, 
  onNavigateToDrive,
  requests 
}: RideRequestsModalProps) {
  if (!isOpen) return null;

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
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-[#010c46] rounded-lg w-full max-w-md overflow-hidden border border-primary/20 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-destructive to-destructive/80 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 rounded-full p-2">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white">Ride Requests</h3>
              <p className="caption text-white/80">{requests.length} pending request{requests.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[60vh] overflow-y-auto">
          {requests.map((request, index) => (
            <div
              key={request.id}
              className={`p-4 flex items-center gap-3 ${
                index !== requests.length - 1 ? "border-b border-white/10" : ""
              }`}
            >
              <button
                onClick={() => setSelectedRider(request.id)}
                className="bg-primary rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 hover:bg-primary/80 transition-colors"
              >
                <span className="text-white">{request.avatar}</span>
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

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-[#000f5c]/50">
          <button
            onClick={() => {
              onClose();
              onNavigateToDrive();
            }}
            className="w-full bg-primary hover:bg-primary/90 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <span>View All Requests</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Rider Profile Modal */}
      {selectedRider && (
        <RiderProfileModal
          isOpen={!!selectedRider}
          onClose={() => setSelectedRider(null)}
          profile={riderProfiles[selectedRider as keyof typeof riderProfiles]}
          onApprove={() => {
            // Handle approve logic
            console.log("Approved rider:", selectedRider);
          }}
          onDecline={() => {
            // Handle decline logic
            console.log("Declined rider:", selectedRider);
          }}
          showActions={true}
        />
      )}
    </div>
  );
}