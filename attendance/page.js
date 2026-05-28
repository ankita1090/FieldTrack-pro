"use client";
import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { useGeoFence } from '../hooks/useGeoFence';
import { useTracking } from '../hooks/useTracking';
import { useAlerts } from '../hooks/useAlerts';

export default function AttendancePage() {
  const [status, setStatus] = useState("Not Punched");
  const [isTracking, setIsTracking] = useState(false);
  const [mode, setMode] = useState("A"); // State for mode
  const [showPrompt, setShowPrompt] = useState(false);
  
  const { getDistance } = useGeoFence();

  // Load initial data only on Client-side
  useEffect(() => {
    setMode(localStorage.getItem("attendanceMode") || "A");
  }, []);

  useAlerts(isTracking);

  useEffect(() => {
    const checkInterval = setInterval(() => {
      const alertData = localStorage.getItem('pendingAlert');
      if (alertData) setShowPrompt(true);
    }, 2000);
    return () => clearInterval(checkInterval);
  }, []);

  useTracking(isTracking);

  const handlePunch = () => {
    const currentMode = localStorage.getItem("attendanceMode") || "A";

    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;

      if (currentMode === "A") {
        const zoneData = localStorage.getItem("assignedZone");
        const zone = zoneData ? JSON.parse(zoneData) : null;
        const dist = zone ? getDistance(latitude, longitude, zone.lat, zone.lng) : Infinity;
        
        if (dist <= (zone?.radius || 0)) {
          setStatus("Punched In (Zone Verified)");
          alert("Success!");
        } else {
          alert("Blocked: Zone ke bahar hain.");
        }
      } else {
        if (!isTracking) {
          localStorage.setItem("activeSession", JSON.stringify({
            startTime: new Date().toISOString(),
            breadcrumbs: []
          }));
          setIsTracking(true);
          setStatus("Punched In (Tracking Active)");
        } else {
          localStorage.removeItem("activeSession");
          setIsTracking(false);
          setStatus("Not Punched");
          alert("Session ended. Data saved.");
        }
      }
    }, (err) => {
      alert("Location access deni hogi!");
    });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="p-10 flex-1">
        <h1 className="text-2xl font-bold mb-6">Attendance Portal</h1>
        <div className="bg-white p-8 rounded-xl border shadow-sm">
          {/* Ab yahan state variable use ho raha hai, error nahi aayega */}
          <p className="mb-4 font-semibold">Mode: {mode}</p>
          <button 
            onClick={handlePunch} 
            className="bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-800 transition"
          >
            {isTracking ? "Punch Out" : "Punch In"}
          </button>
        </div>
      </main>
    </div>
  );
}