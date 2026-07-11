import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import "./index.css";
import AppBridgeProvider from "./components/AppBridgeProvider.jsx";

const appConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  host: new URLSearchParams(location.search).get("host") || "",
  forceRedirect: true,
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppBridgeProvider config={appConfig}>
      <Provider store={store}>
        <App />
      </Provider>
    </AppBridgeProvider>
  </StrictMode>
);
