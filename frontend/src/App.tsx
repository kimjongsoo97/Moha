import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import type React from "react";
import { useGoogleAnalytics } from "./hooks/useGoogleAnalytics";
import { ConfirmProvider } from "./components/common/ConfirmContext";

const LayoutWithAnalytics = ({ children }: { children: React.ReactNode }) => {
  useGoogleAnalytics();
  return <>{children}</>;
};

function App() {
  return (
    <div className="mx-auto bg-gray-50">
      <BrowserRouter basename={__BASE_PATH__}>
        <LayoutWithAnalytics>
          <ConfirmProvider>
            <div className="min-h-screen">
              <AppRoutes />
            </div>
          </ConfirmProvider>
        </LayoutWithAnalytics>
      </BrowserRouter>
    </div>
  );
}

export default App;
