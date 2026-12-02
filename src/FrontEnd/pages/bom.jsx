
import { useState } from "react";
import { Plus, Pencil, Trash2, FileSpreadsheet } from "lucide-react";

const initialBOMs = [
  {
    id: 1,
    name: "Smart Home Controller",
    product: "Home Automation System",
    components: 12,
    quantity: 500,
    status: "Processed",
  },
  {
    id: 2,
    name: "Industrial Sensor Board",
    product: "Industrial IoT Device",
    components: 8,
    quantity: 250,
    status: "Pending",
  },
];

const emptyForm = {
  name: "",
  product: "",
  components: "",
  quantity: "",
  status: "Pending",
};

function BOM() {
  const [boms, setBoms] = useState(initialBOMs);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const resetForm = () => {
    setFormData({ ...emptyForm });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (bom) => {
    setFormData({
      name: bom.name,
      product: bom.product,
      components: String(bom.components),
      quantity: String(bom.quantity),
      status: bom.status,
    });

    setEditingId(bom.id);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedBOM = {
      ...formData,
      components: Number(formData.components),
      quantity: Number(formData.quantity),
    };

    if (editingId !== null) {
      setBoms((prev) =>
        prev.map((bom) =>
          bom.id === editingId
            ? { ...bom, ...updatedBOM }
            : bom
        )
      );
    } else {
      setBoms((prev) => [
        ...prev,
        { id: Date.now(), ...updatedBOM },
      ]);
    }

    resetForm();
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this BOM?")) return;

    setBoms((prev) => prev.filter((bom) => bom.id !== id));
  };

  return (
    <div className="components-page">
      <div className="page-heading components-heading">
        <div>
          <h1>BOM Management</h1>
          <p>Manage product bills of materials and component requirements.</p>
        </div>

        <button
          className="add-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Create BOM
        </button>
      </div>

      {showForm && (
        <form className="component-form" onSubmit={handleSubmit}>
          <h2>{editingId !== null ? "Edit BOM" : "Create New BOM"}</h2>

          <input
            placeholder="BOM Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />

          <input
            placeholder="Product Name"
            value={formData.product}
            onChange={(e) =>
              setFormData({ ...formData, product: e.target.value })
            }
            required
          />

          <input
            type="number"
            min="1"
            placeholder="Number of Components"
            value={formData.components}
            onChange={(e) =>
              setFormData({ ...formData, components: e.target.value })
            }
            required
          />

          <input
            type="number"
            min="1"
            placeholder="Required Quantity"
            value={formData.quantity}
            onChange={(e) =>
              setFormData({ ...formData, quantity: e.target.value })
            }
            required
          />

          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value })
            }
          >
            <option value="Pending">Pending</option>
            <option value="Processed">Processed</option>
          </select>

          <div className="form-actions">
            <button type="submit" className="add-button">
              {editingId !== null ? "Update BOM" : "Save BOM"}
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
              <th>BOM Name</th>
              <th>Product</th>
              <th>Components</th>
              <th>Required Quantity</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {boms.map((bom) => (
              <tr key={bom.id}>
                <td>
                  <FileSpreadsheet size={16} />
                  {" "}{bom.name}
                </td>
                <td>{bom.product}</td>
                <td>{bom.components}</td>
                <td>{bom.quantity}</td>
                <td>
                  <span className={`status ${bom.status.toLowerCase()}`}>
                    {bom.status}
                  </span>
                </td>
                <td className="action-buttons">
                  <button
                    aria-label="Edit BOM"
                    onClick={() => handleEdit(bom)}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    aria-label="Delete BOM"
                    onClick={() => handleDelete(bom.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {boms.length === 0 && (
              <tr>
                <td colSpan="6">No BOMs found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BOM;
