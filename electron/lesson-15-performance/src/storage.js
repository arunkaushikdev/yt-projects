// The page only asks. The main process owns the database.
export const listExpenses = () => window.expensesApi.list();
export const addExpense = (expense) => window.expensesApi.add(expense);
export const removeExpense = (id) => window.expensesApi.remove(id);
export const getStats = () => window.expensesApi.stats();

// Native Save / Open dialogs run in main; export reads the database itself
export const exportCsv = () => window.expensesApi.exportCsv();
export const importCsv = () => window.expensesApi.importCsv();

// Native menus: right-click menu for one expense, and the messages the application menu sends
export const showExpenseMenu = (expense) => window.expensesApi.showExpenseMenu(expense);
export const onMenuAction = (callback) => window.expensesApi.onMenuAction(callback);

// Drag and drop and the clipboard: text goes to main, which parses and validates it
export const importText = (text) => window.expensesApi.importText(text);
export const pasteExpenses = () => window.expensesApi.pasteExpenses();
export const copySummary = () => window.expensesApi.copySummary();

// The page reports its errors to main, which writes them to the log file
export const reportError = (message) => window.expensesApi.reportError(message);

// The monthly budget (main checks it after every new expense and shows a notification)
export const getBudget = () => window.expensesApi.getBudget();
export const setBudget = (amount) => window.expensesApi.setBudget(amount);

// Settings: main validates every change, saves it and applies it
export const getPreferences = () => window.expensesApi.getPreferences();
export const setPreference = (key, value) =>
  window.expensesApi.setPreference(key, value);
