
import { useState } from "react";
import { Search, ShoppingCart, CheckCircle } from "lucide-react";

const initialRecommendations = [
  {
    id: 1,
    partNumber: "MCU-STM32-001",
    component: "STM32 Microcontroller",
    supplier: "TechSource Electronics",
    price: 450,
    available: 1200,
    delivery: 3,
    rating: 4.8,
    risk: "Low",
  },
  {
    id: 2,
    partNumber: "IC-NE555-002",
    component: "Timer IC",
    supplier: "Global Components Ltd",
    price: 18,
    available: 5000,
    delivery: 5,
    rating: 4.5,
    risk: "Low",
  },
  {
    id: 3,
    partNumber: "CAP-100UF-004",
    component: "100uF Capacitor",
    supplier: "ElectroHub Solutions",
    price: 12,
    available: 200,
    delivery: 12,
    rating: 3.9,
    risk: "High",
  },
  {
    id: 4,
    partNumber: "RES-10K-003",
    component: "10K Resistor",
    supplier: "TechSource Electronics",
    price: 2,
    available: 10000,
    delivery: 2,
    rating: 4.8,
    risk: "Low",
  },
];

function Procurement() {
  const [recommendations] = useState(initialRecommendations);
  const [search, setSearch] = useState("");
  const [selectedRisk, setSelectedRisk] = useState("All");

  const filteredRecommendations = recommendations.filter((item) => {
    const matchesSearch =
      item.component.toLowerCase().includes(search.toLowerCase()) ||
      item.supplier.toLowerCase().includes(search.toLowerCase());

    const matchesRisk =
      selectedRisk === "All" || item.risk === selectedRisk;

    return matchesSearch && matchesRisk;
  });

  return (
    <div className="components-page">
      <div className="page-heading">
        <div>
          <h1>Procurement Recommendations</h1>
          <p>Find suitable suppliers based on price, availability and risk.</p>
        </div>
      </div>

      <div className="component-toolbar">
        <div className="component-search">
          <Search size={18} />
          <input
            placeholder="Search component or supplier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={selectedRisk}
          onChange={(e) => setSelectedRisk(e.target.value)}
        >
          <option value="All">All Risk Levels</option>
          <option value="Low">Low Risk</option>
          <option value="High">High Risk</option>
        </select>
      </div>

      <div className="component-table-container">
        <table>
          <thead>
            <tr>
              <th>Component</th>
              <th>Supplier</th>
              <th>Unit Price</th>
              <th>Available Stock</th>
              <th>Delivery (Days)</th>
              <th>Rating</th>
              <th>Risk</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRecommendations.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.component}</strong>
                  <br />
                  <small>{item.partNumber}</small>
                </td>
                <td>{item.supplier}</td>
                <td>₹{item.price}</td>
                <td>{item.available.toLocaleString("en-IN")}</td>
                <td>{item.delivery}</td>
                <td>⭐ {item.rating}</td>
                <td>
                  <span className={`status ${item.risk.toLowerCase()}`}>
                    {item.risk}
                  </span>
                </td>
                <td>
                  <button className="recommend-button">
                    <CheckCircle size={16} />
                    Select
                  </button>
                </td>
              </tr>
            ))}

            {filteredRecommendations.length === 0 && (
              <tr>
                <td colSpan="8">No recommendations found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Procurement;
