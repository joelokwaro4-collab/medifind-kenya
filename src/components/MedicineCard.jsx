import { MapPin, Navigation, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { directionsUrl } from "./PharmacyCard.jsx";
import { stockStatus } from "../data/medicines.js";
const color = { "In stock": "bg-green-100 text-green-700", "Low stock": "bg-amber-100 text-amber-700", "Out of stock": "bg-red-100 text-red-700" };
export default function MedicineCard({ m, pharmacy, selected, onCompare }) {
  const s = stockStatus(m.qty);
  const hrs = Math.max(1, Math.round((Date.now() - new Date(m.updated)) / 36e5));
  return (
    <div className="card">
      <div className="flex items-start justify-between gap-2">
        <div><h3 className="font-semibold">{m.name} <span className="text-slate-500">{m.strength}</span></h3>
          <p className="text-sm text-slate-600">{m.generic} · {m.brand} · {m.form}</p></div>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${color[s]}`}>{s}</span>
      </div>
      <p className="mt-3 text-2xl font-bold text-primary">KES {m.price}</p>
      <p className="mt-2 flex items-center gap-1 text-sm"><MapPin className="h-4 w-4" />{pharmacy.name} · {pharmacy.location} · {pharmacy.distance} km</p>
      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500"><Clock className="h-3 w-3" />Updated {hrs}h ago</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link to={`/medicine?pharmacy=${pharmacy.id}`} className="btn-outline flex-1">View Pharmacy</Link>
        <a href={directionsUrl(pharmacy.coords)} target="_blank" rel="noreferrer" className="btn-primary flex-1"><Navigation className="h-4 w-4" />Directions</a>
        <label className="flex w-full items-center gap-2 text-sm"><input type="checkbox" checked={selected} onChange={() => onCompare(m.id)} />Compare</label>
      </div>
    </div>
  );
}
