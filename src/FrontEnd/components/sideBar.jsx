
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Cpu,
  Truck,
  FileSpreadsheet,
  ShoppingCart,
  ChartNoAxesCombined,
  Bell,
  Settings
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Components", path: "/components", icon: Cpu },
  { name: "Suppliers", path: "/suppliers", icon: Truck },
  { name: "BOM Management", path: "/bom", icon: FileSpreadsheet },
  { name: "Procurement", path: "/procurement", icon: ShoppingCart },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { name: "Alerts", path: "/alerts", icon: Bell },
  { name: "Settings", path: "/settings", icon: Settings },

];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>SupplyIQ</h2>
        <span>Supply Chain Intelligence</span>
      </div>

      <nav>
        <p className="menu-heading">MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
