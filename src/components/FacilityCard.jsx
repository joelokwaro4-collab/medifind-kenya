import { MapPin, Clock, Phone, BadgeCheck, Navigation } from "lucide-react";
import { directionsUrl } from "./PharmacyCard.jsx";
export default function FacilityCard({ f, onDetails }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-light px-3 py-1 text-xs font-medium text-primary">{f.category}</span>
        <span className={`flex items-center gap-1 text-xs ${f.verified ? "text-secondary" : "text-slate-400"}`}><BadgeCheck className="h-4 w-4" />{f.verified ? "Verified (sample)" : "Unverified"}</span>
      </div>
      <h3 className="mt-3 font-semibold">{f.name}</h3>
      <p className="mt-2 flex items-center gap-1 text-sm text-slate-600"><MapPin className="h-4 w-4" />{f.address} · {f.distance} km</p>
      <p className="mt-1 flex items-center gap-1 text-sm text-slate-600"><Clock className="h-4 w-4" />{f.hours}</p>
      <p className="mt-1 flex items-center gap-1 text-sm text-slate-600"><Phone className="h-4 w-4" />{f.phone}</p>
      {f.services && <p className="mt-2 text-xs text-slate-500">Services: {f.services.join(", ")}</p>}
      <div className="mt-4 flex gap-2">
        {onDetails && <button onClick={() => onDetails(f)} className="btn-outline flex-1">View Details</button>}
        <a href={directionsUrl(f.coords)} target="_blank" rel="noreferrer" className="btn-primary flex-1"><Navigation className="h-4 w-4" />Directions</a>
      </div>
    </div>
  );
}
