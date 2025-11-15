import { ArrowLeft, User, Car, MapPin, Clock, Bell, Shield, HelpCircle, LogOut, Edit, Award, DollarSign, AlertCircle } from "lucide-react";
import imgRectangle1 from "figma:asset/44701eaea20a8d60e0757bcaad673980efe21340.png";
import imgRectangle2 from "figma:asset/5983338d99c5efde1ee7c2d69990169d4e3d059b.png";
import svgPaths from "../imports/svg-y4gnn6cvjn";

interface ProfileProps {
  onNavigate: (screen: string) => void;
  pendingRequests?: any[];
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

export default function Profile({ onNavigate, pendingRequests }: ProfileProps) {
  return (
    <div className="bg-white relative h-screen overflow-hidden flex flex-col" data-name="profile">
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

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-[#000f5c]">
        {/* Profile Header */}
        <div className="bg-[#010c46] p-6">
          <div className="flex items-start gap-4">
            <div className="bg-primary rounded-full w-20 h-20 flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-white mb-1">John Anderson</h4>
                  <p className="caption text-muted-foreground">CDSID: janders2</p>
                  <p className="caption text-muted-foreground">Engineering Department</p>
                </div>
                <button className="text-primary">
                  <Edit className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 p-4 bg-[#000f5c]">
          <div className="bg-[#010c46] rounded-lg p-3 text-center">
            <p className="text-white mb-1">42</p>
            <p className="caption text-muted-foreground">Total Trips</p>
          </div>
          <div className="bg-[#010c46] rounded-lg p-3 text-center">
            <p className="text-white mb-1">124 kg</p>
            <p className="caption text-muted-foreground">CO₂ Saved</p>
          </div>
        </div>

        {/* Personal Info Section */}
        <div className="p-4 space-y-4 pb-24">
          {/* Pending Requests */}
          {pendingRequests && pendingRequests.length > 0 && (
            <div className="bg-[#010c46] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-5 h-5 text-primary" />
                <label className="text-white uppercase tracking-wide">Pending Requests</label>
              </div>
              
              <div className="space-y-3">
                {pendingRequests.map((request, index) => (
                  <div key={index} className="bg-[#000f5c] rounded-lg p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-white">{request.driver}'s Carpool</p>
                        <p className="caption text-muted-foreground">{request.vehicle}</p>
                      </div>
                      <span className="caption bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded">
                        Pending
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="caption text-muted-foreground">{request.departureTime}</span>
                      <span className="caption text-muted-foreground">•</span>
                      <span className="caption text-muted-foreground">{request.to}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-[#010c46] rounded-lg p-4">
            <label className="text-white uppercase tracking-wide mb-3 block">Personal Information</label>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="caption text-muted-foreground">Home Location</p>
                  <p className="text-white">Livonia, MI 48150</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-green-500" />
                <div>
                  <p className="caption text-muted-foreground">Work Location</p>
                  <p className="text-white">World Headquarters, Dearborn</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <p className="caption text-muted-foreground">Typical Work Hours</p>
                  <p className="text-white">8:30 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Info */}
          <div className="bg-[#010c46] rounded-lg p-4">
            <label className="text-white uppercase tracking-wide mb-3 block">Vehicle Information</label>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Car className="w-5 h-5 text-primary" />
                <div>
                  <p className="caption text-muted-foreground">Vehicle</p>
                  <p className="text-white">Ford Mach-E - Sand</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <span className="caption text-primary">#</span>
                </div>
                <div>
                  <p className="caption text-muted-foreground">License Plate</p>
                  <p className="text-white">EXJ 28DH</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <span className="caption text-primary">🎨</span>
                </div>
                <div>
                  <p className="caption text-muted-foreground">Color</p>
                  <p className="text-white">Sand</p>
                </div>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-[#010c46] rounded-lg overflow-hidden">
            <button className="w-full p-4 flex items-center gap-3 text-left border-b border-white/10">
              <Bell className="w-5 h-5 text-primary" />
              <span className="text-white flex-1">Notifications</span>
            </button>
            <button className="w-full p-4 flex items-center gap-3 text-left border-b border-white/10">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-white flex-1">Privacy & Safety</span>
            </button>
            <button className="w-full p-4 flex items-center gap-3 text-left">
              <HelpCircle className="w-5 h-5 text-primary" />
              <span className="text-white flex-1">Help & Support</span>
            </button>
          </div>

          {/* Logout */}
          <button className="w-full bg-destructive/20 text-destructive rounded-lg p-4 flex items-center justify-center gap-2">
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>

          <div className="text-center py-4">
            <p className="caption text-muted-foreground">Version 1.0.0</p>
            <p className="caption text-muted-foreground">© 2025 Ford Motor Company</p>
          </div>
        </div>
      </div>
    </div>
  );
}