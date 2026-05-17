import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { NasikoLayout } from "@/components/layout/NasikoLayout";
import { AgentsPage } from "@/pages/AgentsPage";
import { LocalSetupPage } from "@/pages/LocalSetupPage";
import { LoggingDashboard } from "@/pages/LoggingDashboard";

/**
 * Nasiko React shell:
 * - Shared layout + theme toggle lives in NasikoLayout
 * - `/logs` — observability-style log explorer (mock data)
 * - `/agents` — registry overview scaffold (mock data)
 * - `/setup` — local Docker / uv quickstart
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<NasikoLayout />}>
          <Route path="/" element={<Navigate to="/logs" replace />} />
          <Route path="/logs" element={<LoggingDashboard />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/setup" element={<LocalSetupPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/logs" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
