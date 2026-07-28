import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import AppLayout from "@/components/layout/AppLayout";
import DealsPage from "@/pages/DealsPage";
import AccountWorkspace from "@/pages/AccountWorkspace";
import PlaceholderPage from "@/pages/PlaceholderPage";
import { SettingsProvider } from "@/context/SettingsContext";

function App() {
  return (
    <div className="App">
      <SettingsProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Navigate to="/deals" replace />} />
              <Route path="/deals" element={<DealsPage />} />
              <Route path="/accounts/:id" element={<AccountWorkspace />} />
              <Route path="/home" element={<PlaceholderPage title="Home Page" />} />
              <Route
                path="/website-visitors"
                element={<PlaceholderPage title="Website Visitors Page" />}
              />
              <Route
                path="/outreach"
                element={<PlaceholderPage title="Outreach Page" />}
              />
              <Route
                path="/pixel-company"
                element={<PlaceholderPage title="Pixel Company Page" />}
              />
              <Route
                path="/my-company-ips"
                element={<PlaceholderPage title="My Company IPs Page" />}
              />
              <Route
                path="/tracker-settings"
                element={<PlaceholderPage title="Tracker Settings Page" />}
              />
              <Route
                path="/copilot"
                element={<PlaceholderPage title="Copilot Page" />}
              />
              <Route
                path="/companies"
                element={<PlaceholderPage title="Companies Page" />}
              />
              <Route
                path="/people"
                element={<PlaceholderPage title="People Page" />}
              />
              <Route
                path="/vault"
                element={<PlaceholderPage title="Vault Page" />}
              />
              <Route
                path="/history"
                element={<PlaceholderPage title="History Page" />}
              />
              <Route
                path="/workflows"
                element={<PlaceholderPage title="Workflows Page" />}
              />
              <Route
                path="/radar"
                element={<PlaceholderPage title="Radar Page" />}
              />
              <Route
                path="/integrations"
                element={<PlaceholderPage title="Integrations Page" />}
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </SettingsProvider>
      <Toaster theme="dark" richColors position="bottom-right" />
    </div>
  );
}

export default App;


// import React from 'react'

// function App() {
//   return (
//     <div className="min-h-screen bg-background text-foreground p-8">
//       <h1 className="text-red-500 text-3xl font-bold text-primary">Welcome to Outmate</h1>
//       <p className="mt-4 text-muted-foreground">Your app is running!</p>
//     </div>
//   )
// }

// export default App
