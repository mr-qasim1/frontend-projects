// UserContext.jsx
import { createContext, useState } from "react";

export const dataContext = createContext();

export function UserContext({ children }) {
  let [searchTerm, setSearchTerm] = useState("");
  let [filteredItems, setFilteredItems] = useState([]); // array rakhenge
  let [showCart, setShowcart] = useState(false);
  let [information, setInformation] = useState(false);

  let data = {
    searchTerm,
    setSearchTerm,
    filteredItems,
    setFilteredItems,
    showCart,
    setShowcart,
    information,
    setInformation,
  }

  return (
    <dataContext.Provider value={data}>
      {children}
    </dataContext.Provider>
  );
}
