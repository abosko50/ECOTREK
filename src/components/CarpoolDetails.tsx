import { ArrowLeft, MapPin, Clock, Users, Star, MessageCircle, Phone, Mail, Calendar, Check, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import imgRectangle1 from "figma:asset/44701eaea20a8d60e0757bcaad673980efe21340.png";
import imgRectangle2 from "figma:asset/5983338d99c5efde1ee7c2d69990169d4e3d059b.png";
import svgPaths from "../imports/svg-y4gnn6cvjn";

interface CarpoolDetailsProps {
  carpool: any;
  onNavigate: (screen: string) => void;
  onJoinRequest: (carpool: any) => void;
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

export default function CarpoolDetails({ carpool, onNavigate, onJoinRequest }: CarpoolDetailsProps) {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [requestSent, setRequestSent] = useState(false);

  const handleJoinRequest = () => {
    onJoinRequest(carpool);
    setRequestSent(true);
    setShowConfirmation(true);
    
    // Auto-hide confirmation after 3 seconds
    setTimeout(() => {
      setShowConfirmation(false);
    }, 3000);
  };

  if (!carpool) {
    return (
      <div className="h-screen bg-[#000f5c] flex items-center justify-center">
        <p className="text-white">No carpool selected</p>
      </div>
    );
  }

  return (
    <div className="bg-white relative h-screen overflow-hidden flex flex-col" data-name="carpool-details">
      {/* Header */}
      <div className="relative h-[80px] w-full flex-shrink-0">
        <img alt="" className="absolute inset-0 object-cover w-full h-full pointer-events-none" src={imgRectangle1} />
        
        {/* Back Button */}
        <button 
          onClick={() => onNavigate("rider-search")}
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

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-[#000f5c] p-5 pb-24">
        {/* Driver Info Card */}
        <div className="bg-[#010c46] rounded-lg p-5 mb-4">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center">
              <span className="text-white">{carpool.driver.charAt(0)}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="text-white">{carpool.driver}</h4>
                {carpool.verified && (
                  <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                )}
              </div>
              <p className="caption text-muted-foreground">{carpool.vehicle}</p>
              {carpool.driverCdsid && (
                <p className="caption text-muted-foreground">CDSID: {carpool.driverCdsid}</p>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 bg-primary text-white rounded-lg p-2 flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" />
              <span className="caption">Message</span>
            </button>
            <button className="bg-primary/20 text-white rounded-lg p-2">
              <Phone className="w-4 h-4" />
            </button>
            <button className="bg-primary/20 text-white rounded-lg p-2">
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Route Details */}
        <div className="bg-[#010c46] rounded-lg p-5 mb-4">
          <label className="text-white uppercase tracking-wide mb-3 block">Route Details</label>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="caption text-muted-foreground">Pickup Location</p>
                <p className="text-white">{carpool.from}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <p className="caption text-muted-foreground">Dropoff Location</p>
                <p className="text-white">{carpool.to}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="caption text-muted-foreground">Departure Time</p>
                <p className="text-white">{carpool.departureTime}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="caption text-muted-foreground">Available Seats</p>
                <p className="text-white">{carpool.seatsAvailable} of 3 seats</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="caption text-muted-foreground">Active Days</p>
                <div className="flex gap-1 mt-1">
                  {carpool.days && carpool.days.map((day: string) => (
                    <span key={day} className="caption bg-primary/20 text-primary px-2 py-1 rounded">
                      {day}
                    </span>
                  ))}
                  {!carpool.days && (
                    <span className="caption text-white">{carpool.day}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Driver Notes */}
        <div className="bg-[#010c46] rounded-lg p-5 mb-4">
          <label className="text-white uppercase tracking-wide mb-2 block">Driver Notes</label>
          <p className="text-muted-foreground">
            Happy to make small detours for pickup! Please be ready 5 minutes before departure time. 
            Non-smoking vehicle. Feel free to bring coffee or snacks.
          </p>
        </div>

        {/* Carpool Benefits */}
        <div className="bg-[#010c46] rounded-lg p-5 mb-4">
          <label className="text-white uppercase tracking-wide mb-3 block">Your Impact</label>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">CO₂ Saved per Trip</p>
              <p className="text-green-500">~3.2 kg</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">Estimated Fuel Savings</p>
              <p className="text-green-500">$8.50/trip</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">Parking Spots Saved</p>
              <p className="text-green-500">1 space/day</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button 
            onClick={handleJoinRequest}
            disabled={requestSent}
            className={`w-full rounded-lg p-4 flex items-center justify-center gap-2 ${
              requestSent 
                ? 'bg-green-500 text-white' 
                : 'bg-primary text-white'
            }`}
          >
            {requestSent ? (
              <>
                <Check className="w-5 h-5" />
                <span>Request Sent</span>
              </>
            ) : (
              <span>Request to Join Carpool</span>
            )}
          </button>
          <button 
            onClick={() => onNavigate("map-view")}
            className="w-full bg-[#010c46] text-white rounded-lg p-4 border border-primary/30"
          >
            View on Map
          </button>
        </div>

        {/* Confirmation Toast */}
        {showConfirmation && (
          <div className="fixed bottom-32 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 z-50">
            <CheckCircle2 className="w-5 h-5" />
            <span>Request sent to {carpool.driver}!</span>
          </div>
        )}
      </div>
    </div>
  );
}