import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram } from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4">
        <div><h3 className="text-lg font-bold text-white">MediFind Kenya</h3><p className="mt-2 text-sm">Find Your Medicine. Find Healthcare Near You.</p></div>
        <div className="space-y-2 text-sm"><h4 className="font-semibold text-white">Company</h4><Link to="/about" className="block hover:text-white">About MediFind</Link><Link to="/contact" className="block hover:text-white">Contact Us</Link></div>
        <div className="space-y-2 text-sm"><h4 className="font-semibold text-white">Legal</h4><Link to="/privacy" className="block hover:text-white">Privacy Policy</Link><Link to="/terms" className="block hover:text-white">Terms and Conditions</Link><Link to="/faq" className="block hover:text-white">FAQ</Link></div>
        <div><h4 className="font-semibold text-white">Follow us</h4><div className="mt-3 flex gap-3">{[Facebook, Twitter, Instagram].map((I, i) => <a key={i} href="#" onClick={(e) => e.preventDefault()} className="rounded-full bg-white/10 p-2 hover:bg-white/20"><I className="h-4 w-4" /></a>)}</div></div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">© 2026 MediFind Kenya. All listings are sample data for demonstration.</p>
    </footer>
  );
}
