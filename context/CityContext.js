import { createContext, useContext, useState } from "react";

const CityContext = createContext(null);

export function CityProvider({ children }) {
  const [city, setCity] = useState("New York");
  return (
    <CityContext.Provider value={{ city, setCity }}>
      {children}
    </CityContext.Provider>
  );
}

export function useCity() {
  const context = useContext(CityContext);
  if (!context) {
    throw new Error("useCity must be used within CityProvider");
  }
  return context;
}
