
import Sidebar from "../components/sideBar";
import Header from "../components/header";
import { Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-section">
        <Header />

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
