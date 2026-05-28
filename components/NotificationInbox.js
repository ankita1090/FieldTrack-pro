"use client";
import { useEffect, useState } from 'react';

export default function NotificationInbox() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    try {
      const rawData = localStorage.getItem("auditLogs");
      if (!rawData) return;
      
      const savedAlerts = JSON.parse(rawData);
      
      // Filter safe way mein karo
      const filtered = (Array.isArray(savedAlerts) ? savedAlerts : []).filter(
        (log) => log?.type === "LOCATION_DISABLED"
      );
      setAlerts(filtered);
    } catch (error) {
      console.error("Error loading alerts:", error);
      setAlerts([]); // Error ho toh empty array set kar do
    }
  }, []);

  return (
    <div className="bg-red-50 p-4 border border-red-200 rounded-lg">
      <h3 className="text-red-700 font-bold">Active Alerts</h3>
      <ul>
        {alerts.map((alert, i) => (
          <li key={i} className="text-sm text-red-600">
            {alert?.message || "No message"} at {alert?.timestamp ? new Date(alert.timestamp).toLocaleTimeString() : "N/A"}
          </li>
        ))}
      </ul>
    </div>
  );
}