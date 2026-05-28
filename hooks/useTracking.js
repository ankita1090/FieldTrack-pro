"use client";
import { useEffect } from 'react';

export const useTracking = (isActive) => {
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      navigator.geolocation.getCurrentPosition((pos) => {
        const newPoint = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          time: new Date().toLocaleTimeString(),
        };

        const session = JSON.parse(localStorage.getItem("activeSession"));
        if (session) {
          session.breadcrumbs.push(newPoint);
          localStorage.setItem("activeSession", JSON.stringify(session));
          console.log("Breadcrumb recorded:", newPoint);
        }
      });
    }, 600000); // 10 minutes

    return () => clearInterval(interval);
  }, [isActive]);
};