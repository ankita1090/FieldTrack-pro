"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("member");
  const router = useRouter();

  const handleLogin = () => {
    // 5.7.1: Login success event
    localStorage.setItem("userName", userName);
    localStorage.setItem("userRole", role);
    localStorage.setItem("isLoggedIn", "true");
    
    // Audit Log mein login ka entry add karo
    const loginLog = {
      timestamp: new Date().toISOString(),
      actor: { name: userName, role: role },
      action: "LOGIN_SUCCESS",
      target: "System",
      outcome: "Success"
    };
    localStorage.setItem("auditLogs", JSON.stringify([loginLog]));
    
    router.push("/dashboard");
  };

 return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">
          FieldTrack <span className="text-blue-600">Pro</span>
        </h2>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" type="text" placeholder="John Doe" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Role</label>
            <select className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
              <option>Member</option>
              <option>Editor</option>
              <option>Admin</option>
            </select>
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition transform hover:scale-[1.02]">
            Login to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}