import Sidebar from './Sidebar'; // Tumhara purana Sidebar component

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar fixed rahega */}
      <div className="w-64 bg-slate-900 text-white shadow-lg">
        <Sidebar />
      </div>
      
      {/* Content area */}
      <main className="flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}