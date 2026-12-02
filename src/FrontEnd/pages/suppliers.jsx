
import { useState } from "react";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";

const initialSuppliers = [
  {
    id: 1,
    name: "TechSource Electronics",
    contact: "Rahul Sharma",
    email: "rahul@techsource.com",
    location: "Bengaluru",
    rating: 4.8,
    status: "Active",
  },
  {
    id: 2,
    name: "Global Components Ltd",
    contact: "Priya Kumar",
    email: "priya@globalcomponents.com",
    location: "Mumbai",
    rating: 4.5,
    status: "Active",
  },
  {
    id: 3,
    name: "ElectroHub Solutions",
    contact: "Arun Mehta",
    email: "arun@electrohub.com",
    location: "Chennai",
    rating: 3.9,
    status: "Inactive",
  },
];

const emptyForm = {
  name: "",
  contact: "",
  email: "",
  location: "",
  rating: "",
  status: "Active",
};

function Suppliers() {
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.name.toLowerCase().includes(search.toLowerCase()) ||
      supplier.location.toLowerCase().includes(search.toLowerCase())
  );

  const resetForm = () => {
    setFormData({ ...emptyForm });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (supplier) => {
    setFormData({
      ...supplier,
      rating: String(supplier.rating),
    });
    setEditingId(supplier.id);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedSupplier = {
      ...formData,
      rating: Number(formData.rating),
    };

    if (editingId !== null) {
      setSuppliers((prev) =>
        prev.map((supplier) =>
          supplier.id === editingId
            ? { ...supplier, ...updatedSupplier }
            : supplier
        )
      );
    } else {
      setSuppliers((prev) => [
        ...prev,
        { id: Date.now(), ...updatedSupplier },
      ]);
    }

    resetForm();
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this supplier?")) return;

    setSuppliers((prev) =>
      prev.filter((supplier) => supplier.id !== id)
    );
  };

  return (
    <div className="components-page">
      <div className="page-heading components-heading">
        <div>
          <h1>Suppliers</h1>
          <p>Manage supplier information and performance.</p>
        </div>

        <button
          className="add-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add Supplier
        </button>
      </div>

      <div className="component-toolbar">
        <div className="component-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by supplier name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {showForm && (
        <form className="component-form" onSubmit={handleSubmit}>
          <h2>
            {editingId !== null ? "Edit Supplier" : "Add New Supplier"}
          </h2>

          <input
            placeholder="Supplier Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />

          <input
            placeholder="Contact Person"
            value={formData.contact}
            onChange={(e) =>
              setFormData({ ...formData, contact: e.target.value })
            }
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />

          <input
            placeholder="Location"
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
            required
          />

          <input
            type="number"
            min="0"
            max="5"
            step="0.1"
            placeholder="Rating (0–5)"
            value={formData.rating}
            onChange={(e) =>
              setFormData({ ...formData, rating: e.target.value })
            }
            required
          />

          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value })
            }
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <div className="form-actions">
            <button type="submit" className="add-button">
              {editingId !== null ? "Update Supplier" : "Save Supplier"}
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
              <th>Supplier</th>
              <th>Contact Person</th>
              <th>Email</th>
              <th>Location</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredSuppliers.map((supplier) => (
              <tr key={supplier.id}>
                <td>{supplier.name}</td>
                <td>{supplier.contact}</td>
                <td>{supplier.email}</td>
                <td>{supplier.location}</td>
                <td>⭐ {supplier.rating}</td>
                <td>
                  <span
                    className={`status ${supplier.status.toLowerCase()}`}
                  >
                    {supplier.status}
                  </span>
                </td>
                <td className="action-buttons">
                  <button
                    aria-label="Edit supplier"
                    onClick={() => handleEdit(supplier)}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    aria-label="Delete supplier"
                    onClick={() => handleDelete(supplier.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredSuppliers.length === 0 && (
              <tr>
                <td colSpan="7">No suppliers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Suppliers;
