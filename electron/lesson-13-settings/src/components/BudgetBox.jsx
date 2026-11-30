import { useState, useEffect } from "react";
import { getBudget, setBudget } from "../storage.js";
import { currencySymbol } from "../format.js";

// One number: the monthly budget. Main checks it after every new expense.
function BudgetBox() {
  const [value, setValue] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getBudget().then((b) => setValue(b ? String(b) : ""));
  }, []);

  const save = async () => {
    await setBudget(Number(value) || 0);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <span className="budget-box">
      <input
        id="budget-input"
        type="number"
        min="0"
        placeholder={`Monthly budget (${currencySymbol()})`}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button id="budget-save" onClick={save}>Set budget</button>
      {saved && <span className="status">Saved</span>}
    </span>
  );
}

export default BudgetBox;
