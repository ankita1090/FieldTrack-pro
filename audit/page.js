"use client";
import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const role = typeof window !== "undefined" ? localStorage.getItem("userRole") : "member";
  const currentUserName = typeof window !== "undefined" ? localStorage.getItem("userName") : "";

  useEffect(() => {
    const allLogs = JSON.parse(localStorage.getItem('auditLogs') || "[]");

   // audit/page.js mein filter update
if (role === 'admin') {
  setLogs(allLogs); // Admin ko sab dikhega [cite: 5.7.3]
} else if (role === 'editor') {
  // Editor sirf apni team ka data dekhega
  setLogs(allLogs.filter(log => log.teamId === myTeamId)); 
} else {
  // Member sirf apna [cite: 5.7.3]
  setLogs(allLogs.filter(log => log.actor.name === currentUserName));
}
  }, [role, currentUserName]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="p-10 flex-1">
        <h1 className="text-2xl font-bold mb-6">
          {role === 'admin' ? "Organization Audit Logs" : "My Activity Logs"}
        </h1>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-400">
                <th className="p-3">Timestamp</th>
                <th className="p-3">Action</th>
                <th className="p-3">Target</th>
              </tr>
            </thead>
            <tbody>
              {logs.length > 0 ? (
                logs.map((log, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-3">{new Date(log.timestamp).toLocaleTimeString()}</td>
                    <td className="p-3">{log.action}</td>
                    <td className="p-3">{log.target}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="3" className="p-6 text-center">No logs found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}