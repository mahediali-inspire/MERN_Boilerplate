// App entry: global styles, i18n, then React with the error boundary and providers.
import ReactDOM from "react-dom/client";

import App from "./app/App.jsx";
import AppProviders from "./app/providers/AppProviders.jsx";
import ErrorBoundary from "./components/feedback/ErrorBoundary.jsx";

import "./styles/index.css";
import "./i18n/index.js";

// ErrorBoundary is outermost so a crash anywhere shows a fallback instead of a white screen.
ReactDOM.createRoot(document.getElementById("root")).render(
  <ErrorBoundary>
    <AppProviders>
      <App />
    </AppProviders>
  </ErrorBoundary>,
);
