
import { useState } from "react";
import { Search, Plus, Cpu, Pencil, Trash2 } from "lucide-react";

const initialComponents = [
  {
    id: 1,
    partNumber: "MCU-STM32-001",
    name: "STM32 Microcontroller",
    manufacturer: "STMicroelectronics",
    category: "Microcontroller",
    stock: 1200,
    status: "Available",
  },
  {
    id: 2,
    partNumber: "IC-NE555-002",
    name: "Timer IC",
    manufacturer: "Texas Instruments",
    category: "Integrated Circuit",
    stock: 0,
    status: "Out of Stock",
  },
  {
    id: 3,
    partNumber: "RES-10K-003",
    name: "10K Resistor",
    manufacturer: "Vishay",
    category: "Resistor",
    stock: 5000,
    status: "Available",
  },
  {
    id: 4,
    partNumber: "CAP-100UF-004",
    name: "100uF Capacitor",
    manufacturer: "Murata",
    category: "Capacitor",
    stock: 350,
    status: "Low Stock",
  },
];

const emptyForm = {
  partNumber: "",
  name: "",
  manufacturer: "",
  category: "",
  stock: "",
};

function Components() {
  const [components, setComponents] = useState(initialComponents);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  // Search components
  const filteredComponents = components.filter(
    (component) =>
      component.partNumber.toLowerCase().includes(search.toLowerCase()) ||
      component.name.toLowerCase().includes(search.toLowerCase())
  );

  // Open form for adding a component
  const handleAdd = () => {
    setFormData({ ...emptyForm });
    setEditingId(null);
    setShowForm(true);
  };

  // Open form with existing component data for editing
  const handleEdit = (component) => {
    setFormData({
      partNumber: component.partNumber,
      name: component.name,
      manufacturer: component.manufacturer,
      category: component.category,
      stock: String(component.stock),
    });

    setEditingId(component.id);
    setShowForm(true);
  };

  // Add or update component
  const handleSubmit = (e) => {
    e.preventDefault();

    const stock = Number(formData.stock);

    const updatedComponent = {
      ...formData,
      stock,
      status:
        stock === 0
          ? "Out of Stock"
          : stock < 500
          ? "Low Stock"
          : "Available",
    };

    if (editingId !== null) {
      setComponents((prev) =>
        prev.map((component) =>
          component.id === editingId
            ? { ...component, ...updatedComponent }
            : component
        )
      );
    } else {
      setComponents((prev) => [
        ...prev,
        { id: Date.now(), ...updatedComponent },
      ]);
    }

    resetForm();
  };

  // Delete component
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this component?"
    );

    if (!confirmed) return;

    setComponents((prev) =>
      prev.filter((component) => component.id !== id)
    );
  };

  // Reset form
  const resetForm = () => {
    setFormData({ ...emptyForm });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="components-page">
      <div className="page-heading components-heading">
        <div>
          <h1>Components</h1>
          <p>Manage your electronic component inventory.</p>
        </div>

        <button className="add-button" onClick={handleAdd}>
          <Plus size={18} />
          Add Component
        </button>
      </div>

      <div className="component-toolbar">
        <div className="component-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by part number or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {showForm && (
        <form className="component-form" onSubmit={handleSubmit}>
          <h2>
            {editingId !== null ? "Edit Component" : "Add New Component"}
          </h2>

          <input
            type="text"
            placeholder="Part Number"
            value={formData.partNumber}
            onChange={(e) =>
              setFormData({ ...formData, partNumber: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder="Component Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder="Manufacturer"
            value={formData.manufacturer}
            onChange={(e) =>
              setFormData({ ...formData, manufacturer: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            required
          />

          <input
            type="number"
            min="0"
            placeholder="Stock Quantity"
            value={formData.stock}
            onChange={(e) =>
              setFormData({ ...formData, stock: e.target.value })
            }
            required
          />

          <div className="form-actions">
            <button type="submit" className="add-button">
              {editingId !== null ? "Update Component" : "Save Component"}
            </button>

            <button type="button" onClick={resetForm}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="component-table-container">
        <table>
          <thead>
            <tr>
              <th>Part Number</th>
              <th>Component</th>
              <th>Manufacturer</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredComponents.map((component) => (
              <tr key={component.id}>
                <td>{component.partNumber}</td>
                <td>{component.name}</td>
                <td>{component.manufacturer}</td>
                <td>{component.category}</td>
                <td>{component.stock}</td>

                <td>
                  <span
                    className={`status ${component.status
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                  >
                    {component.status}
                  </span>
                </td>

                <td className="action-buttons">
                  <button
                    aria-label="Edit component"
                    onClick={() => handleEdit(component)}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    aria-label="Delete component"
                    onClick={() => handleDelete(component.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredComponents.length === 0 && (
              <tr>
                <td colSpan="7">No components found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Components;
