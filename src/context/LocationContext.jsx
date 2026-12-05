import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext();
export const useLocationCtx = () => useContext(Ctx);
export function LocationProvider({ children }) {
  const [town, setTown] = useState(() => localStorage.getItem("mf_town") || "Meru");
  const [coords, setCoords] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => localStorage.setItem("mf_town", town), [town]);
  const useMyLocation = () => {
    if (!navigator.geolocation) return setError("Geolocation unsupported. Please type your town.");
    navigator.geolocation.getCurrentPosition(
      (p) => { setCoords([p.coords.latitude, p.coords.longitude]); setTown("Current location"); setError(""); },
      () => setError("Permission denied. Please enter your town manually.")
    );
  };
  return <Ctx.Provider value={{ town, setTown, coords, error, useMyLocation }}>{children}</Ctx.Provider>;
}
