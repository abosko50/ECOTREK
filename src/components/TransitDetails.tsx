import { X, MapPin, Clock, Navigation, Bell, ExternalLink, Bus, Train } from "lucide-react";

interface Stop {
  name: string;
  time: string;
  distance?: string;
}

interface TransitDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  route: {
    id: number;
    name: string;
    destination: string;
    duration: string;
    nextArrival?: string;
    nextDeparture?: string;
    stops?: number;
    transfers?: number;
  };
  type: "bus" | "train";
}

const busStopsList: { [key: string]: Stop[] } = {
  "Route 240": [
    { name: "Livonia Transit Center", time: "7:40 AM", distance: "0.2 mi" },
    { name: "Plymouth Rd & Farmington", time: "7:45 AM", distance: "1.1 mi" },
    { name: "Plymouth Rd & Merriman", time: "7:50 AM", distance: "2.3 mi" },
    { name: "Schoolcraft College", time: "7:55 AM", distance: "3.5 mi" },
    { name: "Ford Rd & Middlebelt", time: "8:00 AM", distance: "4.8 mi" },
    { name: "Michigan Ave & Telegraph", time: "8:05 AM", distance: "6.2 mi" },
    { name: "Dearborn Civic Center", time: "8:10 AM", distance: "7.1 mi" },
    { name: "Ford World Headquarters", time: "8:15 AM", distance: "8.3 mi" },
  ],
  "Route 125": [
    { name: "Livonia Mall", time: "8:00 AM", distance: "0.3 mi" },
    { name: "Seven Mile & Farmington", time: "8:05 AM", distance: "1.5 mi" },
    { name: "I-96 Park & Ride", time: "8:12 AM", distance: "3.2 mi" },
    { name: "Ford Rd Transit Hub", time: "8:18 AM", distance: "5.1 mi" },
    { name: "Product Development Center", time: "8:30 AM", distance: "7.8 mi" },
  ],
  "Route 460": [
    { name: "Livonia Recreation Center", time: "8:15 AM", distance: "0.4 mi" },
    { name: "Six Mile & Newburgh", time: "8:20 AM", distance: "1.2 mi" },
    { name: "Haggerty Rd & Six Mile", time: "8:25 AM", distance: "2.8 mi" },
    { name: "Northville Township", time: "8:32 AM", distance: "4.5 mi" },
    { name: "Plymouth Rd & Haggerty", time: "8:38 AM", distance: "6.2 mi" },
    { name: "Research & Innovation Center", time: "8:45 AM", distance: "9.1 mi" },
  ],
};

const trainStopsList: { [key: string]: Stop[] } = {
  "Amtrak Wolverine": [
    { name: "Livonia Station", time: "7:45 AM", distance: "0.5 mi" },
    { name: "Dearborn Station", time: "8:02 AM", distance: "8.1 mi" },
    { name: "Ford Campus Shuttle Stop", time: "8:07 AM", distance: "9.2 mi" },
  ],
  "SMART Commuter": [
    { name: "Livonia Transit Center", time: "7:30 AM", distance: "0.2 mi" },
    { name: "Redford Junction", time: "7:42 AM", distance: "3.5 mi" },
    { name: "Detroit Central", time: "7:55 AM", distance: "7.8 mi" },
    { name: "Transfer to Ford Shuttle", time: "8:05 AM", distance: "8.2 mi" },
    { name: "Ford Campus", time: "8:15 AM", distance: "10.1 mi" },
  ],
  "QLine + Shuttle": [
    { name: "Livonia Park & Ride", time: "7:45 AM", distance: "0.3 mi" },
    { name: "Downtown Detroit", time: "8:10 AM", distance: "12.5 mi" },
    { name: "Transfer to PDC Shuttle", time: "8:20 AM", distance: "13.1 mi" },
    { name: "Product Development Center", time: "8:30 AM", distance: "15.8 mi" },
  ],
};

export default function TransitDetails({ isOpen, onClose, route, type }: TransitDetailsProps) {
  if (!isOpen) return null;

  const stops = type === "bus" ? busStopsList[route.name] : trainStopsList[route.name];
  const Icon = type === "bus" ? Bus : Train;
  const color = type === "bus" ? "bg-orange-600" : "bg-blue-600";
  const timeLabel = type === "bus" ? "Next Bus" : "Next Train";
  const nextTime = route.nextArrival || route.nextDeparture;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div 
        className="bg-[#000f5c] w-full max-w-lg rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in slide-in-from-bottom duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#010c46] p-4 flex items-center justify-between border-b border-primary/20">
          <div className="flex items-center gap-3 flex-1">
            <div className={`${color} rounded-full p-2 flex-shrink-0`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h3 className="text-white truncate">{route.name}</h3>
              <p className="caption text-muted-foreground truncate">{route.destination}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="ml-2 text-muted-foreground hover:text-white transition-colors p-2 -mr-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 pb-20 space-y-4">
          {/* Quick Info Cards */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[#010c46] rounded-lg p-3 text-center border border-primary/20">
              <Clock className="w-4 h-4 text-primary mx-auto mb-1" />
              <p className="caption text-muted-foreground mb-0.5">{timeLabel}</p>
              <p className="text-white">{nextTime}</p>
            </div>
            <div className="bg-[#010c46] rounded-lg p-3 text-center border border-primary/20">
              <Navigation className="w-4 h-4 text-primary mx-auto mb-1" />
              <p className="caption text-muted-foreground mb-0.5">Duration</p>
              <p className="text-white">{route.duration}</p>
            </div>
            <div className="bg-[#010c46] rounded-lg p-3 text-center border border-primary/20">
              <MapPin className="w-4 h-4 text-primary mx-auto mb-1" />
              <p className="caption text-muted-foreground mb-0.5">{type === "bus" ? "Stops" : "Transfers"}</p>
              <p className="text-white">{type === "bus" ? route.stops : route.transfers}</p>
            </div>
          </div>

          {/* Today's Schedule */}
          <div>
            <label className="text-white uppercase tracking-wide block mb-2">Today's Schedule</label>
            <div className="bg-[#010c46] rounded-lg p-3 border border-primary/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="caption text-muted-foreground">First {type === "bus" ? "Bus" : "Train"}</span>
                <span className="text-white">6:15 AM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="caption text-muted-foreground">Next Departure</span>
                <span className="text-primary">{nextTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="caption text-muted-foreground">Frequency</span>
                <span className="text-white">Every 30 min</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="caption text-muted-foreground">Last {type === "bus" ? "Bus" : "Train"}</span>
                <span className="text-white">7:45 PM</span>
              </div>
            </div>
          </div>

          {/* Route Stops */}
          {stops && (
            <div>
              <label className="text-white uppercase tracking-wide block mb-2">Route & Stops</label>
              <div className="bg-[#010c46] rounded-lg p-4 border border-primary/20">
                <div className="space-y-4 relative">
                  {/* Vertical line connecting stops */}
                  <div className="absolute left-[7px] top-[12px] bottom-[12px] w-[2px] bg-primary/30" />
                  
                  {stops.map((stop, index) => (
                    <div key={index} className="flex items-start gap-3 relative">
                      {/* Stop indicator */}
                      <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 z-10 ${
                        index === 0 
                          ? 'bg-green-500 border-green-500' 
                          : index === stops.length - 1 
                          ? 'bg-destructive border-destructive' 
                          : 'bg-[#010c46] border-primary'
                      }`} />
                      
                      <div className="flex-1 min-w-0 pt-[-2px]">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <p className="text-white">{stop.name}</p>
                            {stop.distance && index === 0 && (
                              <p className="caption text-green-500">Nearest stop</p>
                            )}
                          </div>
                          <span className="caption text-primary flex-shrink-0">{stop.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2">
            <button className="w-full bg-primary hover:bg-primary/90 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
              <Navigation className="w-4 h-4" />
              <span>Get Directions to Nearest Stop</span>
            </button>
            <button className="w-full bg-[#010c46] hover:bg-[#010c46]/80 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors border border-primary/20">
              <Bell className="w-4 h-4" />
              <span>Set Departure Reminder</span>
            </button>
            <button className="w-full bg-[#010c46] hover:bg-[#010c46]/80 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors border border-primary/20">
              <ExternalLink className="w-4 h-4" />
              <span>View Full Schedule</span>
            </button>
          </div>

          {/* Info Note */}
          <div className="bg-[#010c46]/50 rounded-lg p-3 border border-primary/20 mb-4">
            <p className="caption text-muted-foreground mb-2">💡 Ford Employee Benefit</p>
            <p className="caption text-white leading-relaxed">Show your Ford badge to ride free on all {type === "bus" ? "SMART bus routes" : "designated train lines"} connecting to Ford facilities.</p>
          </div>
        </div>
      </div>
    </div>
  );
}