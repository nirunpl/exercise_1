function InvoiceTable({ invoices }) {
  return (
    <section>
      <h2>Invoices</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Date</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.id}>
              <td>{inv.date}</td>
              <td>{inv.customer_name}</td>
              <td>{inv.amount}</td>
              <td>{inv.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default InvoiceTable;
