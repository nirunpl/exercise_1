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

// ✅ Implemented endpoints:

// 1. POST /invoices → insert invoice
app.post("/invoices", async (req, res) => {
  try {
    const { date, customer_name, amount, status = "unpaid" } = req.body;

    // Validate required fields
    if (!date || !customer_name || !amount) {
      return res.status(400).json({
        error: "Missing required fields: date, customer_name, amount",
      });
    }

    // Validate status
    if (status && !["paid", "unpaid"].includes(status)) {
      return res.status(400).json({
        error: "Status must be either 'paid' or 'unpaid'",
      });
    }

    // Validate amount is a positive number
    if (isNaN(amount) || amount <= 0) {
      return res.status(400).json({
        error: "Amount must be a positive number",
      });
    }

    const result = await db.run(
      "INSERT INTO invoices (date, customer_name, amount, status) VALUES (?, ?, ?, ?)",
      [date, customer_name, amount, status]
    );

    res.status(201).json({
      id: result.lastID,
      date,
      customer_name,
      amount,
      status,
    });
  } catch (error) {
    console.error("Error creating invoice:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 2. GET /invoices → list all invoices
app.get("/invoices", async (req, res) => {
  try {
    const invoices = await db.all("SELECT * FROM invoices ORDER BY date DESC");
    res.json(invoices);
  } catch (error) {
    console.error("Error fetching invoices:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 3. GET /invoices/summary → return { total, paid, unpaid }
app.get("/invoices/summary", async (req, res) => {
  try {
    const summary = await db.get(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) as paid,
        SUM(CASE WHEN status = 'unpaid' THEN 1 ELSE 0 END) as unpaid,
        SUM(amount) as total_amount,
        SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) as paid_amount,
        SUM(CASE WHEN status = 'unpaid' THEN amount ELSE 0 END) as unpaid_amount
      FROM invoices
    `);

    res.json({
      total: summary.total,
      paid: summary.paid,
      unpaid: summary.unpaid,
      total_amount: summary.total_amount || 0,
      paid_amount: summary.paid_amount || 0,
      unpaid_amount: summary.unpaid_amount || 0,
    });
  } catch (error) {
    console.error("Error fetching summary:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 4. PUT /invoices/:id → update invoice by id (from unpaid to paid)
app.put("/invoices/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    if (!status || !["paid", "unpaid"].includes(status)) {
      return res.status(400).json({
        error: "Status must be either 'paid' or 'unpaid'",
      });
    }

    // Check if invoice exists
    const invoice = await db.get("SELECT * FROM invoices WHERE id = ?", [id]);
    if (!invoice) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    // Update the invoice
    await db.run("UPDATE invoices SET status = ? WHERE id = ?", [status, id]);

    // Return updated invoice
    const updatedInvoice = await db.get("SELECT * FROM invoices WHERE id = ?", [
      id,
    ]);
    res.json(updatedInvoice);
  } catch (error) {
    console.error("Error updating invoice:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/", (req, res) => {
  res.json({ message: "Hisaab API running" });
});

const PORT = 4000;
app.listen(PORT, () =>
  console.log(`Backend running on http://localhost:${PORT}`)
);
