import React, { createContext, useState, useContext } from 'react';

const UserModeContext = createContext();

export const useUserMode = () => useContext(UserModeContext);

export const UserModeProvider = ({ children }) => {
  const [isBuyer, setIsBuyer] = useState(false);

  return (
    <UserModeContext.Provider value={{ isBuyer, setIsBuyer }}>
      {children}
    </UserModeContext.Provider>
  );
};
