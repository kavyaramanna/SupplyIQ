
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const monthlySpend = [
  { month: "Jan", spend: 42000 },
  { month: "Feb", spend: 51000 },
  { month: "Mar", spend: 46000 },
  { month: "Apr", spend: 65000 },
  { month: "May", spend: 58000 },
  { month: "Jun", spend: 72000 },
];

const supplierPerformance = [
  { name: "TechSource", score: 92 },
  { name: "Global Components", score: 85 },
  { name: "ElectroHub", score: 68 },
  { name: "Circuit World", score: 78 },
];

const riskDistribution = [
  { name: "Low Risk", value: 65 },
  { name: "Medium Risk", value: 25 },
  { name: "High Risk", value: 10 },
];

const COLORS = ["#16a34a", "#f59e0b", "#dc2626"];

function Analytics() {
  return (
    <div className="analytics-page">
      <div className="page-heading">
        <div>
          <h1>Analytics</h1>
          <p>Track procurement spending, supplier performance and risk.</p>
        </div>
      </div>

      <div className="analytics-stats">
        <div className="analytics-card">
          <p>Total Procurement Spend</p>
          <h2>₹3.34L</h2>
          <span>Across the last 6 months</span>
        </div>

        <div className="analytics-card">
          <p>Average Supplier Score</p>
          <h2>80.75%</h2>
          <span>Supplier performance index</span>
        </div>

        <div className="analytics-card">
          <p>High Risk Components</p>
          <h2>24</h2>
          <span>Require procurement attention</span>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="analytics-panel">
          <h3>Monthly Procurement Spend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlySpend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="spend" fill="#2563eb" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-panel">
          <h3>Component Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={riskDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {riskDistribution.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-panel supplier-performance">
          <h3>Supplier Performance Score</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={supplierPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} />
              <YAxis
                type="category"
                dataKey="name"
                width={120}
              />
              <Tooltip />
              <Bar
                dataKey="score"
                fill="#0f766e"
                radius={[0, 5, 5, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
