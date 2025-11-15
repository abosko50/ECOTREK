import { useState } from "react";
import Home from "./components/Home";
import MapView from "./components/MapView";
import Drive from "./components/Drive";
import RiderSearch from "./components/RiderSearch";
import CarpoolDetails from "./components/CarpoolDetails";
import Profile from "./components/Profile";
import Messages from "./components/Messages";
import BottomNav from "./components/BottomNav";

type Screen = "home" | "map-view" | "driver-view" | "rider-search" | "carpool-details" | "profile" | "messages";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [selectedCarpool, setSelectedCarpool] = useState<any>(null);
  const [pendingRequests, setPendingRequests] = useState<any[]>([]);

  const handleJoinRequest = (carpool: any) => {
    setPendingRequests([...pendingRequests, { ...carpool, requestDate: new Date() }]);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <Home onNavigate={setCurrentScreen} onSelectCarpool={setSelectedCarpool} />;
      case "map-view":
        return <MapView carpool={selectedCarpool} onNavigate={setCurrentScreen} />;
      case "driver-view":
        return <Drive onNavigate={setCurrentScreen} />;
      case "rider-search":
        return <RiderSearch onNavigate={setCurrentScreen} onSelectCarpool={setSelectedCarpool} />;
      case "carpool-details":
        return <CarpoolDetails carpool={selectedCarpool} onNavigate={setCurrentScreen} onJoinRequest={handleJoinRequest} />;
      case "profile":
        return <Profile onNavigate={setCurrentScreen} pendingRequests={pendingRequests} />;
      case "messages":
        return <Messages onNavigate={setCurrentScreen} />;
      default:
        return <Home onNavigate={setCurrentScreen} onSelectCarpool={setSelectedCarpool} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-md h-screen overflow-hidden relative">
        {renderScreen()}
        <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      </div>
    </div>
  );
}