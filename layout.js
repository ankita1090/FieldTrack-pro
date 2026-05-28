"use client";
import './globals.css';
import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const hasConsented = localStorage.getItem("hasConsented");
    // Agar consent nahi diya aur consent page par nahi hai, toh wahan bhej do
    if (!hasConsented && pathname !== '/consent') {
      router.push('/consent');
    }
  }, [pathname]);
  useEffect(() => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  if (!isLoggedIn && window.location.pathname !== '/login') {
    window.location.href = '/login';
  }
}, []);

  return (
    <html>
      <body>{children}</body>
    </html>
  );
}