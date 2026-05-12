import React, { createContext, useContext, useState, useEffect } from 'react';

// Створюємо контекст
export const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const [basket, setBasket] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  // Функція перемикання
  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const addToBasket = (item) => setBasket([...basket, item]);
  const removeFromBasket = (id) => setBasket(basket.filter(i => i.id !== id));
  const confirmBooking = () => {
    setBookings([...bookings, ...basket]);
    setBasket([]);
  };

  const login = (u) => setUser(u);
  const logout = () => { setUser(null); setBookings([]); };

  return (
    <BasketContext.Provider value={{ 
      basket, basketCount: basket.length, addToBasket, removeFromBasket, 
      confirmBooking, bookings, user, login, logout, 
      darkMode, toggleDarkMode 
    }}>
      {children}
    </BasketContext.Provider>
  );
};

export const useBasket = () => {
  const context = useContext(BasketContext);
  if (!context) {
    throw new Error("useBasket must be used within a BasketProvider");
  }
  return context;
};