import express from "express";
import cors from "cors";
import { initDB } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

let db;
initDB().then((database) => {
  db = database;
});

// ✅ TODOs left for the candidate:
// 1. Implement POST /invoices → insert invoice
// 2. Implement GET /invoices → list all invoices
// 3. Implement GET /invoices/summary → return { total, paid, unpaid }

app.get("/", (req, res) => {
  res.json({ message: "Hisaab API running" });
});

const PORT = 4000;
app.listen(PORT, () =>
  console.log(`Backend running on http://localhost:${PORT}`)
);
