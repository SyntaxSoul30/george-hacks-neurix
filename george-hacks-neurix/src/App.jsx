import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ReliefProvider } from './context/ReliefContext';

// Components
import Navigation from './components/Navigation';

// Pages
import Dashboard from './pages/Dashboard';
import WarehouseMenu from './pages/WarehouseMenu';
import AddItems from './pages/AddItems';
import Ticket from './pages/Ticket';


export default function App() {
  return (
    <ReliefProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
          {/* Top navigation persists across all pages */}
          <Navigation />
          
          {/* Page Routing */}
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/warehouse/:id" element={<WarehouseMenu />} />
            <Route path="/warehouse/:id/add-items" element={<AddItems />} />
            <Route path="/ticket" element={<Ticket />} />
          </Routes>
        </div>
      </Router>
    </ReliefProvider>
  );
}