import { reportError } from "./storage.js";

// Errors that no component catches: send them to main, so they land in the log file too
function installErrorReporting() {
  window.addEventListener("error", (event) => {
    reportError(`${event.message} (${event.filename}:${event.lineno})`);
  });
  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason?.message ?? event.reason;
    reportError(`Unhandled rejection: ${reason}`);
  });
}

export default installErrorReporting;
