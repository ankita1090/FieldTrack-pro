export default function LocationPrompt({ isOpen }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-red-600 z-50 flex flex-col items-center justify-center text-white p-6">
      <h1 className="text-3xl font-bold mb-4">Location Services Required</h1>
      <p>Kripya location enable karein, warna attendance session terminate ho jayega.</p>
      <button onClick={() => window.location.reload()} className="mt-8 bg-white text-red-600 px-6 py-2 rounded">
        Refresh / Re-enable
      </button>
    </div>
  );
}