{% if values.stateManagement == 'context' %}
import React, { createContext, useContext, useState, ReactNode } from 'react';

type AppContextType = {
  count: number;
  incrementCount: () => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

type AppProviderProps = {
  children: ReactNode;
};

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [count, setCount] = useState(0);

  const incrementCount = () => {
    setCount(prevCount => prevCount + 1);
  };

  const value = {
    count,
    incrementCount,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
{% endif %}