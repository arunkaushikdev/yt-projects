const { Notification } = require('electron');
const { showWindow } = require('./tray.cjs');
const { getSettings } = require('./settings.cjs');

// After every new expense: is this month over budget? Tell the user once per month.
function checkBudget(store, win) {
  if (!getSettings(store).notifications) return null; // turned off
  const budget = Number(store.getSetting('budget') ?? 0);
  if (!(budget > 0)) return null; // no budget set

  const month = new Date().toISOString().slice(0, 7); // "2026-11"
  const spent = store.monthTotal(month);
  if (spent <= budget) return null;
  if (store.getSetting('notified_month') === month) return null; // already told them

  store.setSetting('notified_month', month);
  if (!Notification.isSupported()) return null;

  const note = new Notification({
    title: 'Budget exceeded',
    body: `You spent ${spent} this month. Your budget is ${budget}.`,
  });
  note.on('click', () => showWindow(win)); // clicking the notification brings the app back
  note.show();
  return { month, spent, budget };
}

module.exports = { checkBudget };
