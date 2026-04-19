import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useRelief } from '../context/ReliefContext';

export default function Navigation() {
  const { activeBooking } = useRelief();
  const location = useLocation();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo/Brand */}
        <Link to="/" className="text-xl font-black tracking-tight text-blue-900 flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 2.7l6 5.3v7H6v-7l6-5.3z" />
          </svg>
          ReliefConnect
        </Link>

        {/* Links */}
        <div className="flex gap-6 items-center">
          <Link 
            to="/" 
            className={`text-sm font-bold transition-colors ${location.pathname === '/' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
          >
            Map & Centers
          </Link>
          
          <Link 
            to="/ticket" 
            className={`text-sm font-bold flex items-center gap-2 transition-colors ${location.pathname === '/ticket' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
          >
            My Ticket
            {/* Show a pulsing green dot if they have an active reservation ticking down */}
            {activeBooking && activeBooking.status === 'active' && (
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            )}
          </Link>
        </div>

      </div>
    </nav>
  );
}