import { ArrowLeft, MapPin, Navigation, Layers, ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";
import imgRectangle1 from "figma:asset/44701eaea20a8d60e0757bcaad673980efe21340.png";
import imgRectangle2 from "figma:asset/5983338d99c5efde1ee7c2d69990169d4e3d059b.png";
import svgPaths from "../imports/svg-y4gnn6cvjn";

interface MapViewProps {
  carpool: any;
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

export default function MapView({ carpool, onNavigate }: MapViewProps) {
  const [mapType, setMapType] = useState<"standard" | "satellite">("standard");

  if (!carpool) {
    return (
      <div className="h-screen bg-[#000f5c] flex items-center justify-center">
        <p className="text-white">No carpool selected</p>
      </div>
    );
  }

  return (
    <div className="bg-white relative h-screen overflow-hidden flex flex-col" data-name="map-view">
      {/* Header */}
      <div className="relative h-[80px] w-full flex-shrink-0">
        <img alt="" className="absolute inset-0 object-cover w-full h-full pointer-events-none" src={imgRectangle1} />
        
        {/* Back Button */}
        <button 
          onClick={() => onNavigate("carpool-details")}
          className="absolute left-[20px] top-[28px] text-white z-10"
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

      {/* Map Container */}
      <div className="flex-1 relative bg-[#e5e5e5] pb-24">
        {/* Simulated Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#a8dadc] via-[#457b9d] to-[#1d3557]">
          {/* Grid overlay to simulate map */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(0,0,0,0.1) 50px, rgba(0,0,0,0.1) 51px), repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(0,0,0,0.1) 50px, rgba(0,0,0,0.1) 51px)'
          }} />
        </div>

        {/* Route Line */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <path
            d="M 100 150 Q 200 100, 300 220"
            stroke="var(--primary)"
            strokeWidth="4"
            fill="none"
            strokeDasharray="10,5"
          />
        </svg>

        {/* Pickup Marker */}
        <div className="absolute left-[60px] top-[130px] flex flex-col items-center">
          <div className="bg-primary rounded-full w-12 h-12 flex items-center justify-center shadow-lg border-4 border-white">
            <MapPin className="w-6 h-6 text-white fill-white" />
          </div>
          <div className="mt-2 bg-white rounded-lg px-3 py-2 shadow-lg max-w-[120px]">
            <p className="caption text-[#000f5c] text-center">{carpool.from}</p>
          </div>
        </div>

        {/* Destination Marker */}
        <div className="absolute left-[260px] top-[200px] flex flex-col items-center">
          <div className="bg-green-500 rounded-full w-12 h-12 flex items-center justify-center shadow-lg border-4 border-white">
            <MapPin className="w-6 h-6 text-white fill-white" />
          </div>
          <div className="mt-2 bg-white rounded-lg px-3 py-2 shadow-lg max-w-[140px]">
            <p className="caption text-[#000f5c] text-center">{carpool.to}</p>
          </div>
        </div>

        {/* Map Controls */}
        <div className="absolute right-4 top-4 flex flex-col gap-2 z-10">
          <button 
            onClick={() => setMapType(mapType === "standard" ? "satellite" : "standard")}
            className="bg-white rounded-lg p-3 shadow-lg"
          >
            <Layers className="w-5 h-5 text-[#000f5c]" />
          </button>
          <button className="bg-white rounded-lg p-3 shadow-lg">
            <ZoomIn className="w-5 h-5 text-[#000f5c]" />
          </button>
          <button className="bg-white rounded-lg p-3 shadow-lg">
            <ZoomOut className="w-5 h-5 text-[#000f5c]" />
          </button>
        </div>

        {/* Current Location Button */}
        <button className="absolute right-4 bottom-[180px] bg-primary rounded-full p-4 shadow-lg z-10">
          <Navigation className="w-6 h-6 text-white" />
        </button>

        {/* Route Info Card */}
        <div className="absolute bottom-20 left-4 right-4 bg-[#010c46] rounded-lg p-4 shadow-lg z-10">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-white mb-1">{carpool.driver}'s Route</p>
              <p className="caption text-muted-foreground">{carpool.vehicle}</p>
            </div>
            <div className="text-right">
              <p className="text-primary">12.5 mi</p>
              <p className="caption text-muted-foreground">~25 min</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => onNavigate("carpool-details")}
              className="bg-primary text-white rounded-lg p-2 caption"
            >
              View Details
            </button>
            <button className="bg-primary/20 text-primary rounded-lg p-2 caption">
              Start Navigation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}