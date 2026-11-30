import { useEffect } from "react";

// A panel over the page. Every change goes straight to main.
function SettingsPanel({ settings, onChange, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="settings-backdrop" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <h2>Settings</h2>

        <label className="setting-row">
          Theme
          <select
            value={settings.theme}
            onChange={(e) => onChange("theme", e.target.value)}
          >
            <option value="system">Same as the system</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>

        <label className="setting-row">
          Currency
          <select
            value={settings.currency}
            onChange={(e) => onChange("currency", e.target.value)}
          >
            {["₹", "$", "€", "£"].map((symbol) => (
              <option key={symbol} value={symbol}>
                {symbol}
              </option>
            ))}
          </select>
        </label>

        <label className="setting-check">
          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={(e) => onChange("notifications", e.target.checked)}
          />
          Budget notifications
        </label>

        <label className="setting-check">
          <input
            type="checkbox"
            checked={settings.openAtLogin}
            onChange={(e) => onChange("openAtLogin", e.target.checked)}
          />
          Start when I sign in
        </label>

        <label className="setting-check">
          <input
            type="checkbox"
            checked={settings.startHidden}
            disabled={!settings.openAtLogin}
            onChange={(e) => onChange("startHidden", e.target.checked)}
          />
          Start hidden in the tray
        </label>

        <button className="add-btn" onClick={onClose}>Done</button>
      </div>
    </div>
  );
}

export default SettingsPanel;
