import { useEffect } from "react";

export default function Index() {
  // This component will never be shown since App.tsx handles the routing
  // but we keep it for compatibility with the routing setup
  useEffect(() => {
    // Redirect to the main app if needed
    window.location.href = "/";
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Talent.ng API Tester
        </h1>
        <p className="text-gray-600">
          Loading the intelligent API testing client...
        </p>
      </div>
    </div>
  );
}
