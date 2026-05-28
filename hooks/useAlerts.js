"use client";
import { useEffect } from 'react';

export const useAlerts = (isPunchedIn) => {
  useEffect(() => {
    if (!isPunchedIn) return;

    const checkStatus = setInterval(() => {
      // 1. Location Disabled Detection
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        if (result.state === 'denied') {
          console.error("ALERT: Location Disabled!");
          localStorage.setItem('pendingAlert', JSON.stringify({
            type: 'LOCATION_DISABLED',
            timestamp: new Date().toISOString()
          }));
        }
      });

      // 2. Low Battery Detection
      if (navigator.getBattery) {
        navigator.getBattery().then(battery => {
          if (battery.level < 0.15 && !battery.charging) {
            alert("Warning: Low Battery (< 15%)!");
          }
        });
      }
    }, 60000); // 1 minute check interval

    return () => clearInterval(interval);
  }, [isPunchedIn]);
};