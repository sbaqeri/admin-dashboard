import Image from "next/image";

"use client";



export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-6 rounded-xl shadow-lg text-white">
          <h2 className="text-lg font-semibold">Users</h2>
          <p className="text-4xl font-bold mt-2">10</p>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-700 p-6 rounded-xl shadow-lg text-white">
          <h2 className="text-lg font-semibold">Sales</h2>
          <p className="text-4xl font-bold mt-2">$1,200</p>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-700 p-6 rounded-xl shadow-lg text-white">
          <h2 className="text-lg font-semibold">Reports</h2>
          <p className="text-4xl font-bold mt-2">5</p>
        </div>
      </div>
    </div>
  );
}
