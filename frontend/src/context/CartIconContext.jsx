import { createContext, useContext, useRef } from "react";

const CartIconContext = createContext(null);

export const CartIconProvider = ({ children }) => {
  const cartIconRef = useRef(null);

  return (
    <CartIconContext.Provider value={cartIconRef}>
      {children}
    </CartIconContext.Provider>
  );
};

export const useCartIcon = () => useContext(CartIconContext);
