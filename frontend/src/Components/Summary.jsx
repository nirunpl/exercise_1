function Summary({ summary }) {
  return (
    <section>
      <h2>Summary</h2>
      <p>Total: {summary.total}</p>
      <p>Paid: {summary.paid}</p>
      <p>Unpaid: {summary.unpaid}</p>
    </section>
  );
}

export default Summary;
