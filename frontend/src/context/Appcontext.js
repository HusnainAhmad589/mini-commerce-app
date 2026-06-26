import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        cart,
        setCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};