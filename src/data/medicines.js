// DEMONSTRATION DATA ONLY. Prices and stock are invented.
const d = (h) => new Date(Date.now() - h * 36e5).toISOString();
export const medicines = [
  { id: 1, name: "Paracetamol", generic: "Paracetamol", brand: "Panadol", strength: "500mg", form: "Tablet", category: "Pain relief", price: 80, qty: 120, pharmacyId: 1, updated: d(2) },
  { id: 2, name: "Paracetamol", generic: "Paracetamol", brand: "Panadol", strength: "500mg", form: "Tablet", category: "Pain relief", price: 65, qty: 8, pharmacyId: 2, updated: d(5) },
  { id: 3, name: "Amoxicillin", generic: "Amoxicillin", brand: "Amoxil", strength: "500mg", form: "Capsule", category: "Antibiotic", price: 350, qty: 40, pharmacyId: 1, updated: d(8) },
  { id: 4, name: "Amoxicillin", generic: "Amoxicillin", brand: "Amoxil", strength: "500mg", form: "Capsule", category: "Antibiotic", price: 420, qty: 0, pharmacyId: 3, updated: d(30) },
  { id: 5, name: "Ibuprofen", generic: "Ibuprofen", brand: "Brufen", strength: "400mg", form: "Tablet", category: "Pain relief", price: 150, qty: 60, pharmacyId: 3, updated: d(3) },
  { id: 6, name: "Oral Rehydration Salts", generic: "ORS", brand: "Orasel", strength: "20.5g", form: "Sachet", category: "Rehydration", price: 40, qty: 200, pharmacyId: 2, updated: d(1) },
  { id: 7, name: "Cetirizine", generic: "Cetirizine", brand: "Zyrtec", strength: "10mg", form: "Tablet", category: "Allergy", price: 120, qty: 25, pharmacyId: 1, updated: d(12) },
  { id: 8, name: "Cough Syrup", generic: "Dextromethorphan", brand: "Benylin", strength: "100ml", form: "Syrup", category: "Cough & cold", price: 280, qty: 5, pharmacyId: 2, updated: d(20) },
];
export const stockStatus = (q) => (q === 0 ? "Out of stock" : q <= 10 ? "Low stock" : "In stock");
