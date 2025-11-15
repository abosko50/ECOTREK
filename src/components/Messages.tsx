import { Search, Send, MoreVertical, Phone, Video, Users } from "lucide-react";
import imgRectangle1 from "figma:asset/44701eaea20a8d60e0757bcaad673980efe21340.png";
import imgRectangle2 from "figma:asset/5983338d99c5efde1ee7c2d69990169d4e3d059b.png";
import svgPaths from "../imports/svg-y4gnn6cvjn";

interface MessagesProps {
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

const conversations = [
  {
    id: 1,
    type: "group",
    name: "🚗 Morning Livonia → WHQ (Driver)",
    lastMessage: "Trenton: See you at 8:15!",
    time: "10:30 AM",
    unread: 2,
    members: 2,
    isCarpool: true,
    route: "Livonia → WHQ",
    isDriver: true
  },
  {
    id: 2,
    type: "group",
    name: "🚗 Morning Livonia → PDC",
    lastMessage: "Sarah: Thanks for confirming!",
    time: "Yesterday",
    members: 3,
    isCarpool: true,
    route: "Livonia → PDC",
    isDriver: false
  },
  {
    id: 3,
    type: "group",
    name: "🚗 Mid-Week Livonia → WHQ",
    lastMessage: "Michael: Perfect, see everyone Wednesday!",
    time: "2 days ago",
    members: 4,
    isCarpool: true,
    route: "Livonia → WHQ",
    isDriver: false
  },
  {
    id: 4,
    type: "direct",
    name: "Sarah Johnson",
    lastMessage: "Thanks for the ride this morning!",
    time: "Yesterday",
    avatar: "SJ",
  },
  {
    id: 5,
    type: "direct",
    name: "Michael Chen",
    lastMessage: "Are we still meeting at the usual spot?",
    time: "Mon",
    avatar: "MC",
  },
  {
    id: 6,
    type: "direct",
    name: "Trenton Taylor",
    lastMessage: "Great carpooling with you!",
    time: "Mon",
    avatar: "TT",
  },
];

export default function Messages({ onNavigate }: MessagesProps) {
  return (
    <div className="bg-white relative h-screen overflow-hidden flex flex-col" data-name="messages">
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

      {/* Search Bar */}
      <div className="flex-shrink-0 bg-[#000f5c] p-4">
        <div className="bg-[#010c46] rounded-lg p-3 flex items-center gap-3">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search messages"
            className="flex-1 bg-transparent text-white outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto bg-[#000f5c] pb-20">
        {/* Group Chats Section */}
        <div className="px-4 pt-4 pb-2">
          <label className="text-white uppercase tracking-wide block">Carpool Groups</label>
        </div>

        <div className="space-y-0.5 mb-4">
          {conversations.filter(c => c.type === "group").map((conversation) => (
            <button
              key={conversation.id}
              className="w-full bg-[#010c46] hover:bg-[#010c46]/80 px-4 py-3 flex items-center gap-3 text-left transition-colors"
            >
              <div className="relative">
                <div className="bg-green-600 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-white" />
                </div>
                {conversation.unread && conversation.unread > 0 && (
                  <div className="absolute -top-1 -right-1 bg-destructive rounded-full w-5 h-5 flex items-center justify-center">
                    <span className="caption text-white">{conversation.unread}</span>
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-0.5">
                  <p className="text-white truncate">{conversation.name}</p>
                  <span className="caption text-muted-foreground flex-shrink-0 ml-2">{conversation.time}</span>
                </div>
                <p className={`caption truncate ${conversation.unread && conversation.unread > 0 ? "text-white" : "text-muted-foreground"}`}>
                  {conversation.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Direct Messages Section */}
        <div className="px-4 pt-2 pb-2">
          <label className="text-white uppercase tracking-wide block">Direct Messages</label>
        </div>

        <div className="space-y-0.5">
          {conversations.filter(c => c.type === "direct").map((conversation) => (
            <button
              key={conversation.id}
              className="w-full bg-[#010c46] hover:bg-[#010c46]/80 px-4 py-3 flex items-center gap-3 text-left transition-colors"
            >
              <div className="relative">
                <div className="bg-primary rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                  <span className="text-white">{conversation.avatar}</span>
                </div>
                {conversation.unread && conversation.unread > 0 && (
                  <div className="absolute -top-1 -right-1 bg-destructive rounded-full w-5 h-5 flex items-center justify-center">
                    <span className="caption text-white">{conversation.unread}</span>
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-0.5">
                  <p className="text-white truncate">{conversation.name}</p>
                  <span className="caption text-muted-foreground flex-shrink-0 ml-2">{conversation.time}</span>
                </div>
                <p className={`caption truncate ${conversation.unread && conversation.unread > 0 ? "text-white" : "text-muted-foreground"}`}>
                  {conversation.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}