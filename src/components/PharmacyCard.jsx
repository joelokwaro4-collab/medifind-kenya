import { MapPin, Phone, BadgeCheck, Navigation } from "lucide-react";
import { Link } from "react-router-dom";
export const directionsUrl = ([lat, lng]) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
export default function PharmacyCard({ p }) {
  return (
    <div className="card">
      <div className="flex items-start justify-between"><h3 className="font-semibold">{p.name}</h3>{p.verified && <BadgeCheck className="h-5 w-5 text-secondary" />}</div>
      <p className="mt-2 flex items-center gap-1 text-sm text-slate-600"><MapPin className="h-4 w-4" />{p.location} · {p.distance} km</p>
      <p className="mt-1 flex items-center gap-1 text-sm text-slate-600"><Phone className="h-4 w-4" />{p.phone}</p>
      <div className="mt-4 flex gap-2">
        <Link to={`/medicine?pharmacy=${p.id}`} className="btn-outline flex-1">View Medicines</Link>
        <a href={directionsUrl(p.coords)} target="_blank" rel="noreferrer" className="btn-primary"><Navigation className="h-4 w-4" /></a>
      </div>
    </div>
  );
}
