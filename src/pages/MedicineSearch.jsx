import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { medicines } from "../data/medicines.js";
import { pharmacies } from "../data/pharmacies.js";
import MedicineCard from "../components/MedicineCard.jsx";
const uniq = (k) => [...new Set(medicines.map((m) => m[k]))];
export default function MedicineSearch() {
  const [params] = useSearchParams();
  const pharmacyFilter = Number(params.get("pharmacy")) || null;
  const [q, setQ] = useState(params.get("q") || "");
  const [f, setF] = useState({ category: "", brand: "", strength: "", form: "", maxPrice: 500, maxDist: 10, inStock: false });
  const [sort, setSort] = useState("near");
  const [cmp, setCmp] = useState([]);
  const [open, setOpen] = useState(false);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  const ph = (id) => pharmacies.find((p) => p.id === id);
  const toggle = (id) => setCmp((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length < 4 ? [...c, id] : c));
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    return medicines
      .filter((m) => (!t || [m.name, m.generic, m.brand].some((s) => s.toLowerCase().includes(t))) &&
        (!pharmacyFilter || m.pharmacyId === pharmacyFilter) &&
        (!f.category || m.category === f.category) && (!f.brand || m.brand === f.brand) &&
        (!f.strength || m.strength === f.strength) && (!f.form || m.form === f.form) &&
        m.price <= f.maxPrice && ph(m.pharmacyId).distance <= f.maxDist && (!f.inStock || m.qty > 0))
      .sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : ph(a.pharmacyId).distance - ph(b.pharmacyId).distance);
  }, [q, f, sort, pharmacyFilter]);
  const sel = (label, k) => (
    <select className="input" value={f[k]} onChange={(e) => set(k, e.target.value)}>
      <option value="">{label}</option>{uniq(k).map((v) => <option key={v}>{v}</option>)}
    </select>
  );
  const compared = medicines.filter((m) => cmp.includes(m.id));
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <label className="flex items-center gap-3 rounded-2xl border bg-white px-4 shadow-sm"><Search className="h-6 w-6 text-slate-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search medicine by name, brand or generic name..." className="w-full py-4 text-lg outline-none" /></label>
      {pharmacyFilter && <p className="mt-3 text-sm">Showing medicines at <strong>{ph(pharmacyFilter).name}</strong></p>}
      <div className="mt-6 grid gap-6 lg:grid-cols-4">
        <aside className="card h-fit space-y-3">
          <h2 className="font-semibold">Filters</h2>
          {sel("All categories", "category")}{sel("All brands", "brand")}{sel("All strengths", "strength")}{sel("All forms", "form")}
          <label className="block text-sm">Max price: KES {f.maxPrice}<input type="range" min="20" max="500" step="10" value={f.maxPrice} onChange={(e) => set("maxPrice", +e.target.value)} className="w-full" /></label>
          <label className="block text-sm">Max distance: {f.maxDist} km<input type="range" min="1" max="10" value={f.maxDist} onChange={(e) => set("maxDist", +e.target.value)} className="w-full" /></label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.inStock} onChange={(e) => set("inStock", e.target.checked)} />In-stock only</label>
        </aside>
        <section className="lg:col-span-3">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600">{results.length} result(s) · sample data</p>
            <div className="flex gap-2">
              <select className="input !w-auto" value={sort} onChange={(e) => setSort(e.target.value)}><option value="near">Nearest pharmacy</option><option value="low">Lowest price</option><option value="high">Highest price</option></select>
              <button className="btn-green" disabled={cmp.length < 2} onClick={() => setOpen(true)}>Compare ({cmp.length})</button>
            </div>
          </div>
          {results.length === 0 ? <p className="card text-center">No medicines match your search.</p> :
            <div className="grid gap-4 md:grid-cols-2">{results.map((m) => <MedicineCard key={m.id} m={m} pharmacy={ph(m.pharmacyId)} selected={cmp.includes(m.id)} onCompare={toggle} />)}</div>}
        </section>
      </div>
      {open && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50 p-4" onClick={() => setOpen(false)}>
          <div className="max-h-[85vh] w-full max-w-2xl overflow-auto rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex justify-between"><h2 className="text-lg font-bold">Compare prices</h2><button onClick={() => setOpen(false)} aria-label="Close"><X /></button></div>
            <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="py-2">Medicine</th><th>Pharmacy</th><th>Price</th><th>Stock</th><th>Distance</th></tr></thead>
              <tbody>{[...compared].sort((a, b) => a.price - b.price).map((m, i) => (
                <tr key={m.id} className={`border-b ${i === 0 ? "bg-green-50 font-semibold" : ""}`}><td className="py-2">{m.name} {m.strength}</td><td>{ph(m.pharmacyId).name}</td><td>KES {m.price}</td><td>{m.qty}</td><td>{ph(m.pharmacyId).distance} km</td></tr>))}</tbody></table></div>
            <p className="mt-3 text-xs text-slate-500">Cheapest option highlighted.</p>
          </div>
        </div>
      )}
    </div>
  );
}
