import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
const colors = { Pharmacy: "#16A36A", Hospital: "#DC2626", Clinic: "#1677D2", Laboratory: "#7C3AED", Maternity: "#DB2777", Dental: "#EA580C", You: "#172B4D" };
const icon = (cat) => L.divIcon({ className: "", iconSize: [18, 18], html: `<div style="background:${colors[cat] || "#1677D2"};width:18px;height:18px;border-radius:50%;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)"></div>` });
export default function MapView({ items, center = [0.0515, 37.6456], user, onDetails }) {
  return (
    <MapContainer center={user || center} zoom={13} className="h-[60vh] w-full rounded-2xl" style={{ zIndex: 0 }}>
      <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {user && <Marker position={user} icon={icon("You")}><Popup>You are here</Popup></Marker>}
      {items.map((f) => (
        <Marker key={f.id} position={f.coords} icon={icon(f.category)}>
          <Popup><strong>{f.name}</strong><br />{f.address}<br /><em>Sample location</em><br />
            {onDetails && <button onClick={() => onDetails(f)} className="mt-1 text-primary underline">Details</button>}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
