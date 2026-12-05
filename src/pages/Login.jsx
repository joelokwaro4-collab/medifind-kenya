import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
export default function Login() {
  const { login } = useAuth(); const nav = useNavigate();
  const [f, setF] = useState({ email: "", password: "" }); const [err, setErr] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(f.email) || !f.password) return setErr("Enter a valid email and password.");
    const r = login(f.email, f.password); r ? setErr(r) : nav("/");
  };
  return (
    <div className="grid min-h-[70vh] place-items-center bg-light px-4 py-10">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="rounded-lg bg-amber-50 p-2 text-xs text-amber-800">Prototype login stored in your browser only. Not secure authentication.</p>
        {err && <p className="text-sm text-red-600">{err}</p>}
        <input className="input" type="email" placeholder="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <input className="input" type="password" placeholder="Password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        <button className="btn-primary w-full">Log in</button>
        <p className="text-center text-sm">No account? <Link to="/register" className="text-primary">Get started</Link></p>
      </form>
    </div>
  );
}
