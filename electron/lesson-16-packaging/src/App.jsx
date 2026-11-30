import { useState, useEffect, lazy, Suspense } from "react";
import Summary from "./components/Summary.jsx";
import Filters from "./components/Filters.jsx";
import CategoryChart from "./components/CategoryChart.jsx";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import BudgetBox from "./components/BudgetBox.jsx";
import ReportView from "./components/ReportView.jsx";
import DropOverlay from "./components/DropOverlay.jsx";
import { setCurrency } from "./format.js";
import { getPreferences, setPreference } from "./storage.js";
import { listExpenses, addExpense, removeExpense, getStats, exportCsv, importCsv, showExpenseMenu, onMenuAction, importText, pasteExpenses, copySummary } from "./storage.js";
import "./App.css";

// The settings panel is only needed when the user opens it
const SettingsPanel = lazy(() => import("./components/SettingsPanel.jsx"));

function App() {
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState({ count: 0, total: 0, top: null });
  const [month, setMonth] = useState("all");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("");
  const [settings, setSettings] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [broken, setBroken] = useState(false); // for the dev test item

  // one place that re-reads the database after every change
  const refresh = async () => {
    setExpenses(await listExpenses());
    setStats(await getStats());
    applySettings(await getPreferences());
  };

  // the currency lives in format.js: one place for all the money
  const applySettings = (next) => {
    setCurrency(next.currency);
    setSettings(next);
  };

  const handleSetting = async (key, value) => {
    applySettings(await setPreference(key, value));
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

  const showImported = (result) =>
    setStatus(`Imported ${result.imported} expenses` + (result.skipped ? `, skipped ${result.skipped} bad rows` : ""));

  // A CSV file dropped on the window: we got its text, main parses it
  const handleDropText = async (text) => {
    try {
      showImported(await importText(text));
      await refresh();
    } catch {
      setStatus("Could not import that file");
    }
  };

  const handlePaste = async () => {
    showImported(await pasteExpenses());
    await refresh();
  };

  const handleCopy = async () => {
    await copySummary();
    setStatus("Summary copied to the clipboard");
  };

  // The native menu talks to us with short messages. Subscribe once, unsubscribe when the page goes away.
  useEffect(() => {
    return onMenuAction((action) => {
      if (action === "new") document.getElementById("title-input")?.focus();
      else if (action === "import") handleImport();
      else if (action === "export") handleExport();
      else if (action === "refresh") refresh();
      else if (action === "copy") handleCopy();
      else if (action === "paste") handlePaste();
      else if (action === "settings") setShowSettings(true);
      else if (action === "crash-test") setBroken(true);
      else if (action === "error-test") {
        setTimeout(() => { throw new Error("Simulated uncaught error"); });
      }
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

  if (broken) throw new Error("Simulated page error");

  if (isReport) return <ReportView expenses={expenses} />;

  return (
    <div className="app">
      <div className="tracker">
        <h1>Expense Tracker</h1>
        <p className="subtitle">Know where your money goes.</p>
        <DropOverlay onText={handleDropText} />
        {showSettings && settings && (
          <Suspense fallback={null}>
            <SettingsPanel
              settings={settings}
              onChange={handleSetting}
              onClose={() => setShowSettings(false)}
            />
          </Suspense>
        )}

        <div className="toolbar">
          <button onClick={handleImport}>Import CSV</button>
          <button onClick={handleExport}>Export CSV</button>
          <button onClick={handleCopy}>Copy summary</button>
          <button onClick={handlePaste}>Paste expenses</button>
          <button onClick={() => setShowSettings(true)}>Settings</button>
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
        <a className="course-link" href="https://www.youtube.com/@happylearninghq" target="_blank" rel="noreferrer">
          Watch the course
        </a>
      </div>
    </div>
  );
}

export default App;
