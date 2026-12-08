require("dotenv").config();
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const USERS = [{ username: "admin", password: "admin123" }];

// In-memory stores
let materials = [
  { id: 1, code: "BB001", name: "Ayam Giling", category: "Daging", unit: "kg", minimumStock: 5, image: "" },
];
let stokMasuk = [
  { id: "IN001", date: "2026-11-30", time: "13:52:32", materialName: "Ayam Giling", quantity: 10, unit: "kg", supplier: "Ayam Abadi", expiryDate: "2026-12-30" },
];
let stokKeluar = [];
let stock = { "Ayam Giling": 10 };

function auth(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ message: "No token" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    res.status(401).json({ message: "Invalid token" });
  }
}

app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body || {};
  const user = USERS.find((u) => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const token = jwt.sign({ username: user.username }, JWT_SECRET, { expiresIn: "1h" });
  res.json({ token, username: user.username });
});

app.post("/api/auth/logout", auth, (req, res) => res.json({ message: "Logged out" }));
app.get("/api/auth/me", auth, (req, res) => res.json({ username: req.user.username }));

// Materials
app.get("/api/materials", auth, (req, res) => res.json(materials));
app.post("/api/materials", auth, (req, res) => {
  const { name, category, unit, minimumStock, image } = req.body || {};
  const nextId = Math.max(0, ...materials.map((m) => m.id)) + 1;
  const m = { id: nextId, code: `BB${String(nextId).padStart(3, "0")}`, name, category, unit, minimumStock: Number(minimumStock), image: image || "" };
  materials.push(m);
  res.status(201).json(m);
});
app.put("/api/materials/:id", auth, (req, res) => {
  const id = Number(req.params.id);
  const idx = materials.findIndex((m) => m.id === id);
  if (idx === -1) return res.status(404).json({ message: "Not found" });
  materials[idx] = { ...materials[idx], ...req.body, minimumStock: Number(req.body.minimumStock ?? materials[idx].minimumStock) };
  res.json(materials[idx]);
});
app.delete("/api/materials/:id", auth, (req, res) => {
  const id = Number(req.params.id);
  materials = materials.filter((m) => m.id !== id);
  res.json({ message: "Deleted" });
});

// Stok Masuk
app.get("/api/stok-masuk", auth, (req, res) => res.json(stokMasuk));
app.post("/api/stok-masuk", auth, (req, res) => {
  const { materialName, date, quantity, unit, supplier, expiryDate } = req.body || {};
  const t = { id: `IN${String(stokMasuk.length + 1).padStart(3, "0")}`, date, time: new Date().toLocaleTimeString("id-ID", { hour12: false }), materialName, quantity: Number(quantity), unit, supplier, expiryDate };
  stokMasuk.push(t);
  stock[materialName] = (stock[materialName] || 0) + Number(quantity);
  res.status(201).json(t);
});

// Stok Keluar
app.get("/api/stok-keluar", auth, (req, res) => res.json(stokKeluar));
app.post("/api/stok-keluar", auth, (req, res) => {
  const { materialName, date, quantity, unit, purpose } = req.body || {};
  const t = { id: `OUT${String(stokKeluar.length + 1).padStart(3, "0")}`, date, time: new Date().toLocaleTimeString("id-ID", { hour12: false }), materialName, quantity: Number(quantity), unit, purpose };
  stokKeluar.push(t);
  stock[materialName] = (stock[materialName] || 0) - Number(quantity);
  res.status(201).json(t);
});

// Persediaan
app.get("/api/persediaan", auth, (req, res) => {
  const result = Object.keys(stock).map((name) => ({ name, stock: stock[name] }));
  res.json(result);
});

// Dashboard
app.get("/api/dashboard", auth, (req, res) => {
  res.json({
    totalMaterials: materials.length,
    totalStockMasuk: stokMasuk.length,
    totalStockKeluar: stokKeluar.length,
    lowStock: materials.filter((m) => (stock[m.name] || 0) <= m.minimumStock),
  });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
