import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, MapPin, Cross } from "lucide-react";
import { useLocationCtx } from "../context/LocationContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
const links = [["Home", "/"], ["Find Medicine", "/medicine"], ["Nearby Pharmacies", "/pharmacies"], ["Hospitals & Clinics", "/facilities"], ["How It Works", "/#how"], ["About Us", "/about"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { town } = useLocationCtx();
  const { user, logout } = useAuth();
  const cls = ({ isActive }) => `text-sm font-medium hover:text-primary ${isActive ? "text-primary" : ""}`;
  const loc = <span className="flex w-fit items-center gap-1 rounded-full bg-light px-3 py-1 text-sm"><MapPin className="h-4 w-4 text-secondary" />{town}, Kenya</span>;
  const auth = user ? (
    <><span className="text-sm">Hi, {user.name.split(" ")[0]}</span><button onClick={logout} className="btn-outline">Log out</button></>
  ) : (
    <><Link to="/login" onClick={() => setOpen(false)} className="text-sm font-medium">Login</Link><Link to="/register" onClick={() => setOpen(false)} className="btn-primary">Get Started</Link></>
  );
  return (
    <header className="sticky top-0 z-[1000] border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary"><Cross className="h-6 w-6 text-secondary" />MediFind Kenya</Link>
        <nav className="hidden items-center gap-5 lg:flex">{links.map(([l, to]) => <NavLink key={l} to={to} className={cls}>{l}</NavLink>)}</nav>
        <div className="hidden items-center gap-3 lg:flex">{loc}{auth}</div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="space-y-3 border-t bg-white px-4 py-4 lg:hidden">
          {loc}
          {links.map(([l, to]) => <NavLink key={l} to={to} className={(s) => `block ${cls(s)}`} onClick={() => setOpen(false)}>{l}</NavLink>)}
          <div className="flex items-center gap-3 pt-2">{auth}</div>
        </div>
      )}
    </header>
  );
}
