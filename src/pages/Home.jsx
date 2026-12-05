import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Search, Crosshair, Pill, Hospital, Stethoscope, FlaskConical, Baby, Smile } from "lucide-react";
import { useLocationCtx } from "../context/LocationContext.jsx";
import { pharmacies } from "../data/pharmacies.js";
import { facilities } from "../data/facilities.js";
import PharmacyCard from "../components/PharmacyCard.jsx";
import FacilityCard from "../components/FacilityCard.jsx";
const cats = [[Pill, "Pharmacies", "/pharmacies"], [Hospital, "Hospitals", "/facilities?cat=Hospital"], [Stethoscope, "Clinics", "/facilities?cat=Clinic"], [FlaskConical, "Laboratories", "/facilities?cat=Laboratory"], [Baby, "Maternity Centres", "/facilities?cat=Maternity"], [Smile, "Dental Clinics", "/facilities?cat=Dental"]];
const steps = ["Search for your medicine or healthcare facility.", "Compare nearby available options.", "Get directions and visit your preferred facility."];
export default function Home() {
  const nav = useNavigate();
  const { town, setTown, useMyLocation, error } = useLocationCtx();
  const [mode, setMode] = useState("medicine");
  const [q, setQ] = useState("");
  const go = () => nav(`${mode === "medicine" ? "/medicine" : "/facilities"}?q=${encodeURIComponent(q)}`);
  return (
    <>
      <section className="bg-gradient-to-br from-light to-white"><div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-3xl font-extrabold md:text-5xl">Find Your Medicine. <span className="text-primary">Find Healthcare Near You.</span></h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">Discover nearby pharmacies with the medicines you need and locate trusted healthcare facilities wherever you are.</p>
        <div className="card mt-8 text-left">
          <div className="mb-3 flex flex-wrap gap-2">{[["medicine", "Medicine Search"], ["facility", "Healthcare Facility Search"]].map(([k, l]) => <button key={k} onClick={() => setMode(k)} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === k ? "bg-primary text-white" : "bg-light"}`}>{l}</button>)}</div>
          <div className="grid gap-3 md:grid-cols-2">
            <label className="flex items-center gap-2 rounded-xl border px-3"><Search className="h-5 w-5 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && go()} placeholder={mode === "medicine" ? "Search medicine by name or brand..." : "Search hospital, clinic, lab..."} className="w-full py-3 outline-none" /></label>
            <input value={town} onChange={(e) => setTown(e.target.value)} placeholder="Enter your town" className="input" />
          </div>
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="btn-primary" onClick={() => nav(`/medicine?q=${encodeURIComponent(q)}`)}><Search className="h-4 w-4" />Search Medicine</button>
            <button className="btn-green" onClick={() => nav("/facilities")}>Find Healthcare Near Me</button>
            <button className="btn-outline" onClick={useMyLocation}><Crosshair className="h-4 w-4" />Use my location</button>
          </div>
        </div>
      </div></section>
      <section className="mx-auto max-w-7xl px-4 py-12"><h2 className="mb-6 text-2xl font-bold">Quick Access</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">{cats.map(([I, l, to]) => <Link key={l} to={to} className="card flex flex-col items-center gap-3 text-center hover:-translate-y-1"><span className="rounded-full bg-light p-3 text-primary"><I className="h-6 w-6" /></span><span className="text-sm font-medium">{l}</span></Link>)}</div></section>
      <section id="how" className="bg-light py-12"><div className="mx-auto max-w-7xl px-4"><h2 className="mb-6 text-center text-2xl font-bold">How It Works</h2>
        <div className="grid gap-4 md:grid-cols-3">{steps.map((s, i) => <div key={i} className="card text-center"><span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-bold text-white">{i + 1}</span><p className="mt-3 text-sm">{s}</p></div>)}</div></div></section>
      <section className="mx-auto max-w-7xl px-4 py-12"><h2 className="mb-6 text-2xl font-bold">Nearby Pharmacies <span className="text-sm font-normal text-slate-500">(sample data)</span></h2>
        <div className="grid gap-4 md:grid-cols-3">{pharmacies.map((p) => <PharmacyCard key={p.id} p={p} />)}</div></section>
      <section className="mx-auto max-w-7xl px-4 pb-12"><h2 className="mb-6 text-2xl font-bold">Nearby Healthcare Facilities</h2>
        <div className="grid gap-4 md:grid-cols-3">{facilities.slice(0, 3).map((f) => <FacilityCard key={f.id} f={f} />)}</div></section>
      <section className="px-4 pb-16"><div className="mx-auto max-w-5xl rounded-2xl bg-primary p-10 text-center text-white"><h2 className="text-2xl font-bold">Own a pharmacy? List your medicines on MediFind.</h2><p className="mt-2 text-blue-100">Reach patients searching for medicine near you.</p><Link to="/register" className="btn mt-5 bg-white text-primary hover:bg-light">Register your pharmacy</Link></div></section>
    </>
  );
}
