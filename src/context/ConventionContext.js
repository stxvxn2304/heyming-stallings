import React, { createContext, useContext, useState } from 'react';

const ConventionContext = createContext();

export const useConvention = () => useContext(ConventionContext);

export const ConventionProvider = ({ children }) => {
  const [convention, setConvention] = useState('internet');

  return (
    <ConventionContext.Provider value={{ convention, setConvention }}>
      {children}
    </ConventionContext.Provider>
  );
};
