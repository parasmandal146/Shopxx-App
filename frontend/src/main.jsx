import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { BrowserRouter } from "react-router-dom";
import { store, persistor } from "./store/store";

// ── Context providers ─────────────────────────────────────────────────────────
import { AuthProvider }   from "./context/AuthContext.jsx";
import { SearchProvider } from "./context/SearchContext.jsx";
import { ThemeProvider }  from "./context/ThemeContxt.jsx";

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Redux + persist — outermost so every context can access the store if needed */}
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* Theme — wraps everything so dark mode class lands on <html> early */}
        <ThemeProvider>
          {/* Auth — available to all routes */}
          <AuthProvider>
            {/* Search — shared query state across Navbar + HomePage */}
            <SearchProvider>
              <BrowserRouter>
                <App />
              </BrowserRouter>
            </SearchProvider>
          </AuthProvider>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
);
