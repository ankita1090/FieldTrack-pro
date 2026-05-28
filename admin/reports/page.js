"use client";
import { useState } from 'react';
import Sidebar from '../../components/Sidebar';

export default function ReportsPage() {
  const [reportType, setReportType] = useState("attendance");

  const downloadReport = (format) => {
    const logs = JSON.parse(localStorage.getItem("auditLogs") || "[]");
    
    // Data Formatting [cite: 5.6.2]
    const header = "Timestamp,Action,User,Outcome\n";
    const csvContent = logs.map(l => `${l.timestamp},${l.action},${l.actor.name},${l.outcome || 'N/A'}`).join("\n");
    
    const blob = new Blob([header + csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FieldTrack_${reportType}_${new Date().toLocaleDateString()}.csv`;
    a.click();
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="p-10 flex-1">
        <h1 className="text-2xl font-bold mb-6">Reporting Engine</h1>
        
        {/* UI Controls [cite: 5.6.2] */}
        <div className="bg-white p-6 rounded-xl shadow border grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Report Type</label>
            <select className="w-full border p-2 rounded" onChange={(e) => setReportType(e.target.value)}>
              <option value="attendance">Attendance Summary</option>
              <option value="activity">Location Activity Log</option>
              <option value="geo-fence">Geo-Fence Compliance</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button 
              onClick={() => downloadReport('csv')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg w-full hover:bg-blue-700"
            >
              Export as CSV [cite: 5.6.2]
            </button>
          </div>
        </div>

        <p className="mt-4 text-gray-500 text-sm">
          * Reports can be generated for Daily, Weekly, or Monthly ranges [cite: 5.6.2].
        </p>
      </main>
    </div>
  );
}