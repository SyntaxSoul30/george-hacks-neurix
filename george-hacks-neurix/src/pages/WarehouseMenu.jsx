import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { WAREHOUSES } from '../data/mockdata';

export default function WarehouseMenu() {
  const { id } = useParams();
  const navigate = useNavigate();
  const warehouse = WAREHOUSES.find(w => w.id === id);

  if (!warehouse) return <p>Not found</p>;

  // Calculate totals to show simple availability
  const redTotal = warehouse.inventory.red.reduce((acc, curr) => acc + curr.stock, 0);
  const yellowTotal = warehouse.inventory.yellow.reduce((acc, curr) => acc + curr.stock, 0);
  const greenTotal = warehouse.inventory.green.reduce((acc, curr) => acc + curr.stock, 0);

  return (
    <PageShell
      eyebrow="Current Inventory"
      title={warehouse.name}
      subtitle="Overview of available nutrition categories at this location."
      tone="blue"
      actions={
        <button 
          onClick={() => navigate(`/warehouse/${warehouse.id}/add-items`)}
          className="bg-white text-blue-800 hover:bg-gray-100 px-6 py-3 rounded-lg font-bold shadow-sm transition"
        >
          Proceed to Select Items &rarr;
        </button>
      }
    >
      <div className="grid md:grid-cols-3 gap-6">
        {/* Red Category */}
        <div className="bg-white border-t-4 border-red-500 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Protein Focus</h2>
          <span className="inline-block px-3 py-1 bg-red-100 text-red-800 text-xs font-bold rounded-full mb-4">Scarce Availability</span>
          <p className="text-3xl font-light text-gray-700 mb-4">{redTotal} <span className="text-base text-gray-500">units total</span></p>
          <ul className="text-sm text-gray-600 space-y-2">
            {warehouse.inventory.red.map(item => <li key={item.id}>• {item.name}</li>)}
          </ul>
        </div>

        {/* Yellow Category */}
        <div className="bg-white border-t-4 border-yellow-500 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Carbohydrates</h2>
          <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full mb-4">Moderate Availability</span>
          <p className="text-3xl font-light text-gray-700 mb-4">{yellowTotal} <span className="text-base text-gray-500">units total</span></p>
          <ul className="text-sm text-gray-600 space-y-2">
            {warehouse.inventory.yellow.map(item => <li key={item.id}>• {item.name}</li>)}
          </ul>
        </div>

        {/* Green Category */}
        <div className="bg-white border-t-4 border-green-500 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Fiber & Vitamins</h2>
          <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full mb-4">Plentiful</span>
          <p className="text-3xl font-light text-gray-700 mb-4">{greenTotal} <span className="text-base text-gray-500">units total</span></p>
          <ul className="text-sm text-gray-600 space-y-2">
            {warehouse.inventory.green.map(item => <li key={item.id}>• {item.name}</li>)}
          </ul>
        </div>
      </div>
    </PageShell>
  );
}