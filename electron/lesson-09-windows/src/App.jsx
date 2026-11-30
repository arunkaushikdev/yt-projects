import { useState, useEffect } from "react";
import Summary from "./components/Summary.jsx";
import Filters from "./components/Filters.jsx";
import CategoryChart from "./components/CategoryChart.jsx";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import BudgetBox from "./components/BudgetBox.jsx";
import ReportView from "./components/ReportView.jsx";
import { listExpenses, addExpense, removeExpense, getStats, exportCsv, importCsv, showExpenseMenu, onMenuAction } from "./storage.js";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState({ count: 0, total: 0, top: null });
  const [month, setMonth] = useState("all");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("");

  // one place that re-reads the database after every change
  const refresh = async () => {
    setExpenses(await listExpenses());
    setStats(await getStats());
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleAdd = async (expense) => {
    await addExpense(expense); // the database gives the new row its id
    await refresh();
  };

  const handleDelete = async (id) => {
    await removeExpense(id);
    await refresh();
  };

  const handleExport = async () => {
    const result = await exportCsv();
    if (!result.canceled) setStatus(`Exported ${result.count} expenses`);
  };

  const handleImport = async () => {
    const result = await importCsv();
    if (result.canceled) return;
    await refresh();
    setStatus(
      `Imported ${result.imported} expenses` +
        (result.skipped ? `, skipped ${result.skipped} bad rows` : "")
    );
  };

  // The native menu talks to us with short messages. Subscribe once, unsubscribe when the page goes away.
  useEffect(() => {
    return onMenuAction((action) => {
      if (action === "new") document.getElementById("title-input")?.focus();
      else if (action === "import") handleImport();
      else if (action === "export") handleExport();
      else if (action === "refresh") refresh();
      else if (action.startsWith("delete:")) handleDelete(Number(action.slice(7)));
    });
  }, []);

  // The report window loads this same page with #report on the address
  const isReport = window.location.hash === "#report";

  const months = [...new Set(expenses.map((e) => e.date.slice(0, 7)))]
    .sort()
    .reverse();

  const inMonth = expenses.filter(
    (e) => month === "all" || e.date.startsWith(month)
  );
  const visible = inMonth.filter(
    (e) => category === "All" || e.category === category
  );

  const total = visible.reduce((sum, expense) => sum + expense.amount, 0);

  if (isReport) return <ReportView expenses={expenses} />;

  return (
    <div className="app">
      <div className="tracker">
        <h1>Expense Tracker</h1>
        <p className="subtitle">Know where your money goes.</p>

        <div className="toolbar">
          <button onClick={handleImport}>Import CSV</button>
          <button onClick={handleExport}>Export CSV</button>
          <BudgetBox />
          {status && <span className="status">{status}</span>}
          <span className="db-note">
            SQLite: {stats.count} rows
            {stats.top ? `, top category ${stats.top}` : ""}
          </span>
        </div>

        <div className="layout">
          <div className="column">
            <Summary total={total} count={visible.length} />
            <ExpenseForm onAdd={handleAdd} />
            <CategoryChart expenses={inMonth} />
          </div>

          <div className="column">
            <Filters
              months={months}
              month={month}
              onMonthChange={setMonth}
              category={category}
              onCategoryChange={setCategory}
            />
            <ExpenseList
              expenses={visible}
              onDelete={handleDelete}
              onContextMenu={showExpenseMenu}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
