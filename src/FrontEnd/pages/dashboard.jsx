
import {
  Cpu,
  Truck,
  AlertTriangle,
  TrendingUp
} from "lucide-react";

const stats = [
  {
    title: "Total Components",
    value: "1,248",
    icon: Cpu,
    change: "+12% this month"
  },
  {
    title: "Active Suppliers",
    value: "86",
    icon: Truck,
    change: "+5 this month"
  },
  {
    title: "High Risk Components",
    value: "24",
    icon: AlertTriangle,
    change: "Needs attention"
  },
  {
    title: "Potential Savings",
    value: "₹4.8L",
    icon: TrendingUp,
    change: "+8.5% this month"
  }
];

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your supply chain overview.</p>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-header">
                <span>{stat.title}</span>
                <Icon size={22} />
              </div>

              <h2>{stat.value}</h2>
              <p>{stat.change}</p>
            </div>
          );
        })}
      </div>

      <div className="dashboard-section">
        <h2>Supply Chain Overview</h2>
        <p>
          Monitor component availability, supplier performance
          and procurement risks from one place.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
