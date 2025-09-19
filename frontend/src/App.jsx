import { useEffect, useState } from "react";
import InvoiceForm from "./Components/InvoiceForm";
import InvoiceTable from "./Components/InvoiceTable";
import Summary from "./Components/Summary";

const API_URL = "http://localhost:4000";

function App() {
  const [invoices, setInvoices] = useState([]);
  const [summary, setSummary] = useState({ total: 0, paid: 0, unpaid: 0 });

  //   TO DO:
  // - fetchInvoices()
  // - fetchSummary()
  // - handle form submission → refresh both

  useEffect(() => {
    fetchInvoices();
    fetchSummary();
  }, []);

  async function fetchInvoices() {
    // TODO: call GET /invoices and update state
  }

  async function fetchSummary() {
    // TODO: call GET /invoices/summary and update state
  }

  async function addInvoice(invoice) {
    // TODO: call POST /invoices, then refresh invoices + summary
  }

  return (
    <div style={{ margin: "20px", fontFamily: "Arial" }}>
      <h1>Hisaab - Invoice Tracker</h1>
      <Summary summary={summary} />
      <InvoiceForm onAdd={addInvoice} />
      <InvoiceTable invoices={invoices} />
    </div>
  );
}

export default App;
