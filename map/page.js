"use client";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function LiveMap() {
  return (
    <div className="h-[500px] w-full rounded-2xl overflow-hidden">
      <MapContainer center={[23.2599, 77.4126]} zoom={13} style={{ height: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[23.2599, 77.4126]}>
          <Popup>Employee Location</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}