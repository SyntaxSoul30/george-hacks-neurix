import React, { createContext, useState, useContext } from 'react';
import { LIMITS } from '../data/mockdata';

const ReliefContext = createContext();

export const useRelief = () => useContext(ReliefContext);

export const ReliefProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [activeBooking, setActiveBooking] = useState(null);

  const getCategoryCount = (category) => {
    return cart.filter(item => item.category === category)
               .reduce((sum, item) => sum + item.quantity, 0);
  };

  const addToCart = (item, category) => {
    const currentCount = getCategoryCount(category);
    if (currentCount >= LIMITS[category]) return false; // Hit limit

    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, category, quantity: 1 }];
    });
    return true;
  };

  const removeFromCart = (itemId) => {
    setCart(prev => prev.map(i => 
      i.id === itemId ? { ...i, quantity: Math.max(0, i.quantity - 1) } : i
    ).filter(i => i.quantity > 0));
  };

  const confirmBooking = (warehouseId) => {
    const expiresAt = new Date(new Date().getTime() + 60 * 60 * 1000); // 1 hour from now
    setActiveBooking({
      id: `RES-${Math.floor(Math.random() * 10000)}`,
      warehouseId,
      items: [...cart],
      expiresAt,
      status: 'active' // 'active', 'completed', 'cancelled'
    });
    setCart([]); // Clear cart
  };

  const cancelBooking = () => {
    // In a real app, this is where you'd API call to revert inventory
    setActiveBooking(prev => ({ ...prev, status: 'cancelled' }));
  };

  return (
    <ReliefContext.Provider value={{ 
      cart, addToCart, removeFromCart, getCategoryCount, 
      activeBooking, confirmBooking, cancelBooking, LIMITS 
    }}>
      {children}
    </ReliefContext.Provider>
  );
};