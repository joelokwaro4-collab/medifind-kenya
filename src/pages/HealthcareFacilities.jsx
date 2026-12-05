import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, List, Map, X, Crosshair } from "lucide-react";
import { facilities } from "../data/facilities.js";
import { pharmacies } from "../data/pharmacies.js";
import { useLocationCtx } from "../context/LocationContext.jsx";
import FacilityCard from "../components/FacilityCard.jsx";
import MapView from "../components/MapView.jsx";
const all = [...facilities, ...pharmacies.map((p) => ({ ...p, category: "Pharmacy", address: p.location, services: ["Prescriptions", "OTC medicines"] }))];
const cats = ["All", "Hospital", "Clinic", "Pharmacy", "Laboratory", "Maternity", "Dental"];
export default function HealthcareFacilities({ defaultCat = "All" }) {
  const [params] = useSearchParams();
  const { coords, useMyLocation, error } = useLocationCtx();
  const [q, setQ] = useState(params.get("q") || "");
  const [cat, setCat] = useState(params.get("cat") || defaultCat);
  const [dist, setDist] = useState(10);
  const [view, setView] = useState("list");
  const [detail, setDetail] = useState(null);
  const items = useMemo(() => all.filter((f) => (cat === "All" || f.category === cat) && f.distance <= dist &&
    (!q.trim() || (f.name + f.address).toLowerCase().includes(q.trim().toLowerCase()))).sort((a, b) => a.distance - b.distance), [q, cat, dist]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-bold">Healthcare Facilities</h1>
      <p className="text-sm text-amber-700">Sample listings with demonstration coordinates — not real verified facilities.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_auto]">
        <label className="flex items-center gap-2 rounded-xl border px-3"><Search className="h-5 w-5 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by town or facility name..." className="w-full py-2.5 outline-none" /></label>
        <button className="btn-outline" onClick={useMyLocation}><Crosshair className="h-4 w-4" />Use My Current Location</button>
        <div className="flex gap-2">{[["list", List, "List"], ["map", Map, "Map"]].map(([k, I, l]) => <button key={k} onClick={() => setView(k)} className={view === k ? "btn-primary" : "btn-outline"}><I className="h-4 w-4" />{l}</button>)}</div>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-1.5 text-sm ${cat === c ? "bg-primary text-white" : "bg-light"}`}>{c}</button>)}
        <label className="ml-auto text-sm">Within {dist} km <input type="range" min="1" max="10" value={dist} onChange={(e) => setDist(+e.target.value)} /></label>
      </div>
      <div className="mt-6">
        {items.length === 0 ? <p className="card text-center">No facilities match.</p> : view === "map" ? <MapView items={items} user={coords} onDetails={setDetail} /> :
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map((f) => <FacilityCard key={f.id} f={f} onDetails={setDetail} />)}</div>}
      </div>
      {detail && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50 p-4" onClick={() => setDetail(null)}>
          <div className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <button className="mb-2 ml-auto flex rounded-full bg-white p-1" onClick={() => setDetail(null)} aria-label="Close"><X /></button>
            <FacilityCard f={detail} />
          </div>
        </div>
      )}
    </div>
  );
}
