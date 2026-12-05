// SIMULATED auth for the prototype only. Passwords sit in LocalStorage in plain text.
// Replace with Firebase/real backend auth before any real use.
import { createContext, useContext, useState } from "react";
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read("mf_session", null));
  const register = (u) => {
    const users = read("mf_users", []);
    if (users.some((x) => x.email === u.email)) return "An account with this email already exists.";
    localStorage.setItem("mf_users", JSON.stringify([...users, u]));
    return null;
  };
  const login = (email, password) => {
    const u = read("mf_users", []).find((x) => x.email === email && x.password === password);
    if (!u) return "Incorrect email or password.";
    const { password: _p, ...safe } = u;
    localStorage.setItem("mf_session", JSON.stringify(safe)); setUser(safe); return null;
  };
  const logout = () => { localStorage.removeItem("mf_session"); setUser(null); };
  return <Ctx.Provider value={{ user, register, login, logout }}>{children}</Ctx.Provider>;
}
