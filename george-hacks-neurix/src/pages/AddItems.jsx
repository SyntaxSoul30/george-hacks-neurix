import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { WAREHOUSES } from '../data/mockdata';
import { useRelief } from '../context/ReliefContext';

export default function AddItems() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart, removeFromCart, getCategoryCount, LIMITS, confirmBooking } = useRelief();
  const warehouse = WAREHOUSES.find(w => w.id === id);

  if (!warehouse) return <p>Not found</p>;

  const handleReserve = () => {
    confirmBooking(warehouse.id);
    navigate('/ticket');
  };

  const renderCategory = (title, category, items, borderCls) => {
    const current = getCategoryCount(category);
    const max = LIMITS[category];

    return (
      <div className={`mb-8 bg-white p-6 rounded-xl shadow-sm border-l-4 ${borderCls}`}>
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h3 className="text-xl font-bold text-gray-800">{title}</h3>
          <span className="text-sm font-medium bg-gray-100 px-3 py-1 rounded-md text-gray-700">
            Selected: <strong className={current >= max ? 'text-red-600' : ''}>{current}</strong> / {max} units
          </span>
        </div>
        
        <div className="space-y-4">
          {items.map(item => {
            const qty = cart.find(i => i.id === item.id)?.quantity || 0;
            return (
              <div key={item.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-500">Available: {item.stock}</p>
                </div>
                <div className="flex items-center gap-4 bg-white border rounded-lg px-2 py-1 shadow-sm">
                  <button onClick={() => removeFromCart(item.id)} disabled={qty === 0} className="w-8 h-8 text-xl text-gray-500 hover:text-gray-900 disabled:opacity-30">&minus;</button>
                  <span className="w-4 text-center font-bold text-gray-800">{qty}</span>
                  <button onClick={() => addToCart(item, category)} disabled={current >= max || qty >= item.stock} className="w-8 h-8 text-xl text-gray-500 hover:text-gray-900 disabled:opacity-30">+</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <PageShell
      eyebrow="Step 2 of 2"
      title="Select Your Provisions"
      subtitle={`Choose items up to your permitted per-person limits at ${warehouse.name}.`}
      tone="blue"
    >
      <div className="max-w-3xl mx-auto pb-24">
        {renderCategory("Proteins (Red)", "red", warehouse.inventory.red, "border-red-500")}
        {renderCategory("Carbohydrates (Yellow)", "yellow", warehouse.inventory.yellow, "border-yellow-500")}
        {renderCategory("Fiber (Green)", "green", warehouse.inventory.green, "border-green-500")}
      </div>

      {/* Floating Action Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.1)] flex justify-center z-50">
          <div className="w-full max-w-3xl flex justify-between items-center">
            <span className="font-bold text-gray-800">{cart.reduce((a,b)=>a+b.quantity, 0)} Items Selected</span>
            <button onClick={handleReserve} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold shadow-md transition">
              Reserve Items Now
            </button>
          </div>
        </div>
      )}
    </PageShell>
  );
}