export default function EmployeeCard({ employee, onDelete, onEdit, isDarkMode }) {
  return (
    <div className={`employee-card ${isDarkMode ? "dark" : ""}`}>
      <img
        src={employee.profilePicture}
        alt={employee.name}
        className="profile-picture"
      />
      <div className="employee-info">
        <h3>{employee.name}</h3>
        <p className="email">
          <strong>Email:</strong> {employee.email}
        </p>
        <p className="department">
          <strong>Department:</strong> <span className="dept-badge">{employee.department}</span>
        </p>
      </div>
      <div className="action-buttons">
        <button
          className="btn-edit"
          onClick={() => onEdit(employee)}
          title="Edit employee"
        >
          ✎ Edit
        </button>
        <button
          className="btn-delete"
          onClick={() => onDelete(employee.id)}
          title="Delete employee"
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}
