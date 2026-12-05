import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
export default function Register() {
  const { register, login } = useAuth(); const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", phone: "", password: "", confirm: "", type: "Patient" });
  const [err, setErr] = useState("");
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setErr("Enter your full name.");
    if (!/\S+@\S+\.\S+/.test(f.email)) return setErr("Enter a valid email.");
    if (!/^(\+254|0)\d{9}$/.test(f.phone.replace(/\s/g, ""))) return setErr("Enter a valid Kenyan phone number.");
    if (f.password.length < 6) return setErr("Password must be at least 6 characters.");
    if (f.password !== f.confirm) return setErr("Passwords do not match.");
    const { confirm, ...u } = f;
    const r = register(u); if (r) return setErr(r);
    login(f.email, f.password); nav("/");
  };
  return (
    <div className="grid min-h-[70vh] place-items-center bg-light px-4 py-10">
      <form onSubmit={submit} className="card w-full max-w-md space-y-3">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="rounded-lg bg-amber-50 p-2 text-xs text-amber-800">Prototype only: data stays in your browser. Real secure sign-up comes later.</p>
        {err && <p className="text-sm text-red-600">{err}</p>}
        <input className="input" placeholder="Full name" value={f.name} onChange={on("name")} />
        <input className="input" type="email" placeholder="Email" value={f.email} onChange={on("email")} />
        <input className="input" placeholder="Phone (e.g. 0712345678)" value={f.phone} onChange={on("phone")} />
        <input className="input" type="password" placeholder="Password" value={f.password} onChange={on("password")} />
        <input className="input" type="password" placeholder="Confirm password" value={f.confirm} onChange={on("confirm")} />
        <select className="input" value={f.type} onChange={on("type")}><option>Patient</option><option>Pharmacy owner</option><option>Healthcare facility manager</option></select>
        <button className="btn-primary w-full">Create account</button>
        <p className="text-center text-sm">Already registered? <Link to="/login" className="text-primary">Log in</Link></p>
      </form>
    </div>
  );
}
