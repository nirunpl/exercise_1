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
  async function markAsPaid(id) {
    // TODO: call PUT /invoices/:id, then refresh invoices + summary
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Hisaab</h1>
          <p className="text-gray-600">Invoice Tracker & Management System</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Summary summary={summary} />
            <InvoiceForm onAdd={addInvoice} />
          </div>
          <div className="lg:col-span-2">
            <InvoiceTable invoices={invoices} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
