import { useState } from "react";

function InvoiceForm({ onAdd }) {
  const [date, setDate] = useState("");
  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("unpaid");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      date,
      customer_name: customer,
      amount: parseFloat(amount),
      status,
    });
    setDate("");
    setCustomer("");
    setAmount("");
    setStatus("unpaid");
  };

  return (
    <section>
      <h2>Add Invoice</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <input
          type="text"
          value={customer}
          placeholder="Customer Name"
          onChange={(e) => setCustomer(e.target.value)}
          required
        />
        <input
          type="number"
          value={amount}
          placeholder="Amount"
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
        </select>
        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default InvoiceForm;
