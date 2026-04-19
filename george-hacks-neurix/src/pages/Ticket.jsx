import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { useRelief } from '../context/ReliefContext';

export default function Ticket() {
  const { activeBooking, cancelBooking } = useRelief();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!activeBooking || activeBooking.status !== 'active') return;

    const interval = setInterval(() => {
      const distance = activeBooking.expiresAt.getTime() - new Date().getTime();
      if (distance < 0) {
        clearInterval(interval);
        cancelBooking();
        setTimeLeft('EXPIRED');
      } else {
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);
        setTimeLeft(`${m}m ${s}s`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [activeBooking, cancelBooking]);

  if (!activeBooking) {
    return (
      <PageShell title="No Active Reservations" subtitle="You currently do not have any items reserved." tone="blue">
        <button onClick={() => navigate('/')} className="text-blue-600 underline font-medium">Return to Dashboard</button>
      </PageShell>
    );
  }

  const isExpired = activeBooking.status === 'cancelled';

  return (
    <PageShell
      eyebrow="Booking Confirmation"
      title={isExpired ? "Reservation Expired" : "Items Reserved Successfully"}
      subtitle={isExpired ? "Your inventory has been returned to the warehouse." : "Please show this ticket at the distribution center."}
      tone={isExpired ? 'rose' : 'emerald'}
    >
      <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
        <div className={`p-8 text-center ${isExpired ? 'bg-rose-50' : 'bg-emerald-50'}`}>
          <p className={`text-sm font-bold uppercase tracking-widest mb-2 ${isExpired ? 'text-rose-600' : 'text-emerald-700'}`}>
            Ticket ID: {activeBooking.id}
          </p>
          {!isExpired && (
            <div className="mt-4">
              <p className="text-gray-500 text-sm mb-1">Time Remaining to Pickup</p>
              <div className="text-5xl font-mono font-black text-emerald-800 tabular-nums tracking-tighter">
                {timeLeft}
              </div>
            </div>
          )}
        </div>

        <div className="p-8">
          <h3 className="font-bold text-gray-900 border-b pb-4 mb-6">Reserved Provisions</h3>
          <ul className="space-y-4 mb-8">
            {activeBooking.items.map(item => (
              <li key={item.id} className="flex justify-between items-center text-gray-700">
                <span>{item.name}</span>
                <span className="font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-md">x{item.quantity}</span>
              </li>
            ))}
          </ul>
          
          {!isExpired && (
            <button 
              onClick={cancelBooking}
              className="w-full py-4 text-rose-600 font-bold border-2 border-rose-100 rounded-xl hover:bg-rose-50 transition"
            >
              Cancel Reservation
            </button>
          )}
        </div>
      </div>
    </PageShell>
  );
}