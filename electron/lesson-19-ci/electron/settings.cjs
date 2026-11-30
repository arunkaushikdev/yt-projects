const { app, nativeTheme } = require('electron');

// Every setting: a fallback value, and the only values we accept
const SCHEMA = {
  theme: { fallback: 'system', allowed: ['system', 'light', 'dark'] },
  currency: { fallback: '₹', allowed: ['₹', '$', '€', '£'] },
  notifications: { fallback: true, allowed: [true, false] },
  openAtLogin: { fallback: false, allowed: [true, false] },
  startHidden: { fallback: false, allowed: [true, false] },
};

function getSettings(store) {
  const settings = {};
  for (const [key, rule] of Object.entries(SCHEMA)) {
    const saved = store.getSetting(`pref:${key}`);
    settings[key] = saved === undefined ? rule.fallback : JSON.parse(saved);
  }
  // The system knows the truth: the user can change it in Windows Settings
  const login = app.getLoginItemSettings();
  settings.openAtLogin = login.executableWillLaunchAtLogin;
  return settings;
}

// Some settings change the system, not only our page
function applyLoginItem(settings) {
  app.setLoginItemSettings({
    openAtLogin: settings.openAtLogin,
    args: settings.startHidden ? ['--hidden'] : [],
  });
}

function setSetting(store, key, value) {
  const rule = SCHEMA[key];
  if (!rule || !rule.allowed.includes(value)) {
    throw new Error('Invalid setting');
  }
  store.setSetting(`pref:${key}`, JSON.stringify(value));
  const settings = { ...getSettings(store), [key]: value };
  if (key === 'theme') nativeTheme.themeSource = value;
  const system = key === 'openAtLogin' || key === 'startHidden';
  if (system) applyLoginItem(settings);
  return settings;
}

// At startup: the saved theme, before the first window shows
function applySavedTheme(store) {
  nativeTheme.themeSource = getSettings(store).theme;
}

module.exports = { getSettings, setSetting, applySavedTheme };
