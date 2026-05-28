"use client";
import { useRouter } from 'next/navigation';

export default function ConsentPage() {
  const router = useRouter();

  const handleAgree = () => {
    localStorage.setItem("hasConsented", "true");
    router.push("/dashboard"); // Agree karne ke baad dashboard par bhejo
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg">
        <h1 className="text-2xl font-bold mb-4">Location Privacy Consent</h1>
        <p className="text-gray-600 mb-6">
          FieldTrack app aapki location collect karti hai taaki attendance verify ho sake. 
          Hum aapka data 12 mahine tak retain karte hain aur yeh sirf Admin/Editor 
          dwara view kiya ja sakta hai.
        </p>
        <button 
          onClick={handleAgree}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold"
        >
          I Agree & Continue
        </button>
      </div>
    </div>
  );
}