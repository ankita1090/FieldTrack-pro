"use client";
import Link from 'next/link';

export default function Sidebar() {
  // Check karo ki user 'admin' hai ya 'member'
  const role = typeof window !== "undefined" ? localStorage.getItem("userRole") : "member";

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">
      <h2 className="text-xl font-bold mb-10 text-blue-400">FieldTrack</h2>
      <nav className="space-y-4">
        <Link href="/dashboard" className="block p-2 hover:bg-slate-800 rounded">Dashboard</Link>
        <Link href="/attendance" className="block p-2 hover:bg-slate-800 rounded">Attendance</Link>
        
        {/* Sirf Admin/Editor ko ye dikhega */}
        {(role === "admin" || role === "editor") && (
          <>
            <Link href="/admin/zones" className="block p-2 hover:bg-slate-800 rounded">Manage Zones</Link>
            <Link href="/audit" className="block p-2 hover:bg-slate-800 rounded">Audit Logs</Link>
            <Link href="/admin/settings" className="block p-2 hover:bg-slate-800 rounded">Settings</Link>
          </>
        )}
      </nav>
    </aside>
  );
}