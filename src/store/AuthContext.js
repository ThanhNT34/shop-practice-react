import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartInfo, setCartInfo] = useState([]);
  localStorage.setItem("cartStorage", JSON.stringify(cartInfo));

  return (
    <CartContext.Provider value={[ cartInfo, setCartInfo ]}>
      {children}
    </CartContext.Provider>
  );
};
