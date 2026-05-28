"use client";
import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';

export default function AdminSettings() {
  const [mode, setMode] = useState("A");

  useEffect(() => {
    // Page load hote hi current mode check karo
    const currentMode = localStorage.getItem("attendanceMode") || "A";
    setMode(currentMode);
  }, []);

  const toggleMode = () => {
    const newMode = mode === "A" ? "B" : "A";
    localStorage.setItem("attendanceMode", newMode);
    setMode(newMode);
    alert(`Attendance Mode switched to: ${newMode}`);
  };

  return (
    
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="p-10 flex-1">
        <h1 className="text-2xl font-bold mb-6">System Settings</h1>
        
        <div className="bg-white p-8 rounded-xl border shadow-sm max-w-md">
          <h2 className="text-lg font-semibold mb-4">Attendance Mode Configuration</h2>
          <p className="text-gray-600 mb-6">
            Current Active Mode: <span className="font-bold text-blue-600">{mode === "A" ? "Geo-Fencing" : "Continuous Remote Tracking"}</span>
          </p>
          
          <button 
            onClick={toggleMode}
            className={`w-full py-3 px-6 rounded-lg font-bold text-white transition ${
              mode === "A" ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            Switch to Mode {mode === "A" ? "B" : "A"}
          </button>

          <p className="text-xs text-gray-400 mt-4">
            *Mode A: Geo-fence restriction enabled.<br/>
            *Mode B: Continuous GPS tracking enabled.
          </p>
        </div>
      </main>
    </div>
  );
  <div className="mt-6 border-t pt-6">
  <h3 className="font-bold mb-2">Notification Channels</h3>
  <label className="flex items-center gap-2">
    <input type="checkbox" defaultChecked /> Enable Push Notifications
  </label>
  <label className="flex items-center gap-2 mt-2">
    <input type="checkbox" /> Enable Email Alerts
  </label>
</div>
}
// Settings page mein ye function add karo
const revokeConsent = () => {
  localStorage.removeItem("hasConsented");
  alert("Consent revoked! User will be prompted again.");
  window.location.reload();
};

// Button add karo
<button onClick={revokeConsent} className="text-red-600 font-bold mt-4">
  Revoke User Consent
</button>