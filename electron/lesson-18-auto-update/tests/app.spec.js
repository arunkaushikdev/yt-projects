import fs from "node:fs";
import path from "node:path";
import { test, expect } from "./fixtures.js";

// The first summary card shows "Total spent" and the amount
const total = (win) => win.locator(".summary-card").first();

// Fill the form and press Add expense
async function addExpense(win, title, amount) {
  await win.getByPlaceholder("What did you spend on?").fill(title);
  await win.getByPlaceholder(/^Amount/).fill(String(amount));
  await win.getByRole("button", { name: "Add expense" }).click();
}

// Click a menu item from the main process
function clickMenu(app, menu, item) {
  return app.evaluate(({ Menu }, [menu, item]) => {
    const bar = Menu.getApplicationMenu();
    const top = bar.items.find((i) => i.label === menu);
    top.submenu.items.find((i) => i.label === item).click();
  }, [menu, item]);
}

test("starts with an empty list", async ({ launch }) => {
  const app = await launch();
  const win = await app.firstWindow();
  await expect(win).toHaveTitle("Expense Tracker");
  await expect(win.getByText("No expenses yet")).toBeVisible();
});

test("adds an expense and updates the total", async ({ launch }) => {
  const app = await launch();
  const win = await app.firstWindow();
  await addExpense(win, "Coffee", 250);
  await expect(win.getByText("Coffee")).toBeVisible();
  await expect(total(win)).toContainText("₹250");
});

test("remembers data and settings after a restart", async ({ launch }) => {
  const first = await launch();
  const win = await first.firstWindow();
  await addExpense(win, "Tea", 40);
  await win.getByRole("button", { name: "Settings" }).click();
  await win.getByLabel("Currency").selectOption("$");
  await first.close();

  const second = await launch(); // the same data folder
  const again = await second.firstWindow();
  await expect(again.getByText("Tea")).toBeVisible();
  await expect(total(again)).toContainText("$40");
});

test("main refuses an unknown setting", async ({ launch }) => {
  const app = await launch();
  const win = await app.firstWindow();
  const attempt = win.evaluate(() =>
    window.expensesApi.setPreference("theme", "purple"),
  );
  await expect(attempt).rejects.toThrow("Invalid setting");
});

test("we can run code in the main process", async ({ launch }) => {
  const app = await launch();
  const name = await app.evaluate(({ app }) => app.getName());
  expect(name).toBe("expense-tracker-desktop");
});

test("a page error is calm and logged", async ({ launch, dataDir }) => {
  test.skip(!!process.env.APP_EXE, "the test menu is not in the packaged app");
  const app = await launch();
  const win = await app.firstWindow();
  await expect(win.getByText("No expenses yet")).toBeVisible(); // ready
  await clickMenu(app, "Help", "Simulate a page error");
  await expect(win.getByText("Something went wrong")).toBeVisible();

  const logFile = path.join(dataDir, "logs", "app.log");
  await expect
    .poll(() => fs.readFileSync(logFile, "utf8"))
    .toContain("[page] Simulated page error");
});

// Run all of them: npm test
