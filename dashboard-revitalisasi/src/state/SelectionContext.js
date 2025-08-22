// src/state/SelectionContext.jsx
import { createContext, useContext, useState } from "react";

const SelectionContext = createContext();

export const SelectionProvider = ({ children }) => {
  const [selectedProv, setSelectedProv] = useState(null);

  return (
    <SelectionContext.Provider value={{ selectedProv, setSelectedProv }}>
      {children}
    </SelectionContext.Provider>
  );
};

export const useSelection = () => useContext(SelectionContext);

