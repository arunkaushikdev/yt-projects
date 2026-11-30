import { Component } from "react";
import { reportError } from "../storage.js";

// If any component throws while rendering, show a calm message instead of a blank window
class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    // main writes it to the log file
    reportError(`${error.message}\n${info.componentStack}`);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="error-box">
        <h2>Something went wrong</h2>
        <p>The problem was saved in the log. Your expenses are safe.</p>
        <button onClick={() => window.location.reload()}>Reload</button>
      </div>
    );
  }
}

export default ErrorBoundary;
