import { Routes, Route, Link } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import MedicineSearch from "./pages/MedicineSearch.jsx";
import HealthcareFacilities from "./pages/HealthcareFacilities.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

const Soon = () => (
  <div className="p-16 text-center"><h1 className="text-2xl font-bold">Coming in the next stage</h1>
    <Link to="/" className="btn-primary mt-4">Back home</Link></div>
);
export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/medicine" element={<MedicineSearch />} />
        <Route path="/facilities" element={<HealthcareFacilities />} />
        <Route path="/pharmacies" element={<HealthcareFacilities defaultCat="Pharmacy" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Soon />} />
      </Route>
    </Routes>
  );
}
