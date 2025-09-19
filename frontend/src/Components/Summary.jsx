function Summary({ summary }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Financial Summary
      </h2>
      <div className="space-y-4">
        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
          <span className="text-sm font-medium text-blue-700">
            Total Revenue
          </span>
          <span className="text-lg font-bold text-blue-900">
            ${summary.total.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
          <span className="text-sm font-medium text-green-700">
            Paid Invoices
          </span>
          <span className="text-lg font-bold text-green-900">
            ${summary.paid.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
          <span className="text-sm font-medium text-orange-700">
            Outstanding
          </span>
          <span className="text-lg font-bold text-orange-900">
            ${summary.unpaid.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Summary;
