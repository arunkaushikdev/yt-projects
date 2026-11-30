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

// The monthly budget (main checks it after every new expense and shows a notification)
export const getBudget = () => window.expensesApi.getBudget();
export const setBudget = (amount) => window.expensesApi.setBudget(amount);
