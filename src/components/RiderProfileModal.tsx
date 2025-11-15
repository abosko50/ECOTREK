import { X, MapPin, Building2, Clock, Calendar, Briefcase, Phone, Mail, Star, CheckCircle2 } from "lucide-react";

interface RiderProfile {
  id: number;
  name: string;
  avatar: string;
  department: string;
  workLocation: string;
  cdsid: string;
  verified: boolean;
  joinedDate: string;
  pickupLocation: string;
  workSchedule: {
    days: string[];
    preferredArrival: string;
    preferredDeparture: string;
  };
  preferences: {
    quietRide?: boolean;
    musicOk?: boolean;
    conversational?: boolean;
    flexible?: boolean;
  };
  bio?: string;
}

interface RiderProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: RiderProfile;
  onApprove?: () => void;
  onDecline?: () => void;
  showActions?: boolean;
}

export default function RiderProfileModal({ 
  isOpen, 
  onClose, 
  profile,
  onApprove,
  onDecline,
  showActions = true
}: RiderProfileModalProps) {
  if (!isOpen) return null;

  const preferenceLabels = {
    quietRide: "Prefers quiet rides",
    musicOk: "Enjoys music",
    conversational: "Likes to chat",
    flexible: "Flexible with times"
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-[#010c46] rounded-lg w-full max-w-md overflow-hidden border border-primary/20 animate-in fade-in zoom-in duration-200 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary/80 p-6 flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="flex items-start gap-4">
            <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
              <span className="text-primary text-xl">{profile.avatar}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-white">{profile.name}</h3>
                {profile.verified && (
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                )}
              </div>
              <p className="caption text-white/80">{profile.department}</p>
              <p className="caption text-white/60">CDSID: {profile.cdsid}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Bio */}
          {profile.bio && (
            <div className="bg-[#000f5c] rounded-lg p-4">
              <label className="text-white uppercase tracking-wide block mb-2">About</label>
              <p className="text-white/80">{profile.bio}</p>
            </div>
          )}

          {/* Work Location */}
          <div className="bg-[#000f5c] rounded-lg p-4 space-y-3">
            <label className="text-white uppercase tracking-wide block">Work Location</label>
            
            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="caption text-muted-foreground">Workplace</p>
                <p className="text-white">{profile.workLocation}</p>
              </div>
            </div>
          </div>

          {/* Pickup Location */}
          <div className="bg-[#000f5c] rounded-lg p-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <label className="text-white uppercase tracking-wide block mb-1">Pickup Location</label>
                <p className="text-white/80">{profile.pickupLocation}</p>
              </div>
            </div>
          </div>

          {/* Work Schedule */}
          <div className="bg-[#000f5c] rounded-lg p-4 space-y-3">
            <label className="text-white uppercase tracking-wide block">Work Schedule</label>
            
            <div>
              <p className="caption text-muted-foreground mb-2">Active Days</p>
              <div className="flex gap-2 flex-wrap">
                {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => {
                  const isActive = profile.workSchedule.days.includes(day);
                  return (
                    <div
                      key={day}
                      className={`py-2 px-3 rounded-lg ${
                        isActive ? "bg-primary/20 text-primary" : "bg-[#010c46] text-muted-foreground"
                      }`}
                    >
                      <span className="caption">{day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="caption text-muted-foreground">Arrival Time</p>
                  <p className="text-white">{profile.workSchedule.preferredArrival}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="caption text-muted-foreground">Departure Time</p>
                  <p className="text-white">{profile.workSchedule.preferredDeparture}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-[#000f5c] rounded-lg p-4">
            <label className="text-white uppercase tracking-wide block mb-3">Ride Preferences</label>
            <div className="space-y-2">
              {Object.entries(profile.preferences).map(([key, value]) => {
                if (!value) return null;
                return (
                  <div key={key} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <p className="text-white/80">{preferenceLabels[key as keyof typeof preferenceLabels]}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Member Since */}
          <div className="bg-[#000f5c] rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="caption text-muted-foreground">EcoTrek Member Since</p>
                <p className="text-white">{profile.joinedDate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        {showActions && (onApprove || onDecline) && (
          <div className="p-4 border-t border-white/10 bg-[#000f5c]/50 flex gap-3 flex-shrink-0">
            {onDecline && (
              <button
                onClick={() => {
                  onDecline();
                  onClose();
                }}
                className="flex-1 bg-destructive/20 text-destructive hover:bg-destructive/30 py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                <span>Decline</span>
              </button>
            )}
            {onApprove && (
              <button
                onClick={() => {
                  onApprove();
                  onClose();
                }}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Approve</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}