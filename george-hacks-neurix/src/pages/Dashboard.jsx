import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { WAREHOUSES } from '../data/mockdata';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <PageShell
      eyebrow="ReliefConnect Dashboard"
      title="Nearby Distribution Centers"
      subtitle="Select a location to view available supplies based on your area."
      tone="blue"
    >
      <div className="grid gap-6">
        {WAREHOUSES.map(warehouse => (
          <div key={warehouse.id} className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{warehouse.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{warehouse.distance} away</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded font-medium">Relief Hub</span>
                <span className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded font-medium">Operational</span>
              </div>
            </div>
            <button 
              onClick={() => navigate(`/warehouse/${warehouse.id}`)}
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold transition"
            >
              Check Availability
            </button>
          </div>
        ))}
      </div>
    </PageShell>
  );
}