"use client";
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [isClient, setIsClient] = useState(false);
  const [role, setRole] = useState("member");

  useEffect(() => {
    // Ye code sirf browser mein chalega
    setIsClient(true);
    setRole(localStorage.getItem("userRole") || "member");
  }, []);

  // Jab tak client side load na ho jaye, tab tak blank ya loading dikhao
  if (!isClient) return null; 

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">
        {role === 'admin' ? "Admin Dashboard" : "Member Dashboard"}
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow border">
          <h3 className="font-bold text-lg">Attendance</h3>
          <p className="text-gray-500 mb-4">Mark your daily presence.</p>
          <a href="/attendance" className="bg-blue-600 text-white px-4 py-2 rounded">Go to Attendance</a>
        </div>

        {role === 'member' && (
          <div className="bg-white p-6 rounded-xl shadow border">
            <h3 className="font-bold text-lg">My Status</h3>
            <p className="text-green-600 font-bold">Location Consent: Granted</p>
          </div>
        )}
      </div>
    </div>
  );
}