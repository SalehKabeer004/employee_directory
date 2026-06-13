import { useState, useEffect } from "react";
import { departments } from "../data/employees";

export default function EmployeeForm({
  onAddEmployee,
  onEditEmployee,
  editingEmployee,
  onCancel,
  isDarkMode,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "IT",
    profilePicture: "",
  });

  useEffect(() => {
    if (editingEmployee) {
      setFormData({
        name: editingEmployee.name,
        email: editingEmployee.email,
        department: editingEmployee.department,
        profilePicture: editingEmployee.profilePicture,
      });
    } else {
      setFormData({
        name: "",
        email: "",
        department: "IT",
        profilePicture: "",
      });
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert("Please fill in all required fields");
      return;
    }

    if (!formData.email.includes("@")) {
      alert("Please enter a valid email");
      return;
    }

    if (editingEmployee) {
      onEditEmployee({
        ...editingEmployee,
        ...formData,
      });
    } else {
      onAddEmployee({
        id: Date.now(),
        ...formData,
        profilePicture:
          formData.profilePicture ||
          `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name}`,
      });
    }

    setFormData({
      name: "",
      email: "",
      department: "IT",
      profilePicture: "",
    });
  };

  return (
    <div className={`employee-form-container ${isDarkMode ? "dark" : ""}`}>
      <form className="employee-form" onSubmit={handleSubmit}>
        <h2>{editingEmployee ? "Edit Employee" : "Add New Employee"}</h2>

        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter employee name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="profilePicture">Profile Picture URL (optional)</label>
          <input
            type="text"
            id="profilePicture"
            name="profilePicture"
            value={formData.profilePicture}
            onChange={handleChange}
            placeholder="Enter image URL (leave blank for auto-generated)"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            {editingEmployee ? "✓ Update Employee" : "+ Add Employee"}
          </button>
          {editingEmployee && (
            <button
              type="button"
              className="btn-cancel"
              onClick={onCancel}
            >
              ✕ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
