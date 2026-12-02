
import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./FrontEnd/layouts/dashboardLayout";
import Dashboard from "./FrontEnd/pages/dashboard";
import Components from "./FrontEnd/pages/components";
import Suppliers from "./FrontEnd/pages/suppliers";
import BOM from "./FrontEnd/pages/bom";
import Procurement from "./FrontEnd/pages/procurement";
import Analytics from "./FrontEnd/pages/analytics";
import Alerts from "./FrontEnd/pages/alerts";
import Settings from "./FrontEnd/pages/settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="components" element={<Components />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="bom" element={<BOM />} />
          <Route path="procurement" element={<Procurement />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
