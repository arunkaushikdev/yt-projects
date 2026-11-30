// The page only asks. The main process owns the database.
export const listExpenses = () => window.expensesApi.list();
export const addExpense = (expense) => window.expensesApi.add(expense);
export const removeExpense = (id) => window.expensesApi.remove(id);
export const getStats = () => window.expensesApi.stats();

// Native Save / Open dialogs run in main; export reads the database itself
export const exportCsv = () => window.expensesApi.exportCsv();
export const importCsv = () => window.expensesApi.importCsv();
