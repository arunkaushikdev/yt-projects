import Summary from "./Summary.jsx";
import CategoryChart from "./CategoryChart.jsx";

// What the second window shows: the totals and the chart, nothing to type into.
function ReportView({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  return (
    <div className="app">
      <div className="tracker">
        <h1>Expense Report</h1>
        <p className="subtitle">Updates live while you add expenses in the main window.</p>
        <Summary total={total} count={expenses.length} />
        <CategoryChart expenses={expenses} />
      </div>
    </div>
  );
}

export default ReportView;
