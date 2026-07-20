import { createContext, useState } from 'react';

export const AuthProvider = createContext();

export const CartProvider = ({ children }) => {
  const [cartInfo, setCartInfo] = useState([]);

  return (
    <AuthProvider.Provider value={{ cartInfo, setCartInfo }}>
      {children}
    </AuthProvider.Provider>
  );
};
