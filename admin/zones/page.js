"use client";
import { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon
const icon = L.icon({ iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png", iconSize: [25, 41] });

function MapClickHandler({ setPos }) {
  useMapEvents({ click: (e) => setPos(e.latlng) });
  return null;
}

export default function ZoneCreator() {
  const [pos, setPos] = useState({ lat: 23.2599, lng: 77.4126 });
  const [radius, setRadius] = useState(100);

  const saveZone = () => {
    alert(`Zone Saved: ${pos.lat}, ${pos.lng} with radius ${radius}m`);
    // Yahan API call hogi DB mein save karne ke liye
    const saveZone = () => {
  // 1. Data ko object form mein taiyaar karo
  const zoneData = { 
    lat: pos.lat, 
    lng: pos.lng, 
    radius: parseFloat(radius) 
  };

  // 2. LocalStorage mein save karo (taaki attendance page ise access kar sake)
  localStorage.setItem("assignedZone", JSON.stringify(zoneData));

  // 3. Admin ko confirm karo
  alert(`Zone successfully configured at ${pos.lat.toFixed(4)}, ${pos.lng.toFixed(4)} with ${radius}m radius.`);
};
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Create Geo-Fence Zone</h1>
      <div className="h-[400px] w-full rounded-2xl overflow-hidden mb-6 border">
        <MapContainer center={pos} zoom={13} style={{ height: "100%" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={pos} icon={icon} />
          <MapClickHandler setPos={setPos} />
        </MapContainer>
      </div>
      <div className="bg-white p-6 rounded-xl border space-y-4">
        <p>Selected Coordinates: {pos.lat.toFixed(4)}, {pos.lng.toFixed(4)}</p>
        <input type="number" placeholder="Radius (meters)" className="border p-2 w-full rounded" onChange={(e) => setRadius(e.target.value)} />
        <button onClick={saveZone} className="bg-blue-600 text-white px-6 py-2 rounded">Save Zone</button>
      </div>
    </div>
  );
}