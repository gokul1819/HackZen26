import { createContext, useContext, useState, useEffect } from "react";
import { getRegistrations } from "../services/api";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const res = await getRegistrations();
      setRegistrations(res.data);
    } catch (err) {
      console.error("Failed to fetch registrations:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  return (
    <AppContext.Provider
      value={{ registrations, loading, fetchRegistrations }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
