import EmployeeCard from "./EmployeeCard";

export default function EmployeeList({
  employees,
  onDelete,
  onEdit,
  isDarkMode,
}) {
  if (employees.length === 0) {
    return (
      <div className={`no-employees ${isDarkMode ? "dark" : ""}`}>
        <p>📭 No employees found. Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="employee-list">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          onDelete={onDelete}
          onEdit={onEdit}
          isDarkMode={isDarkMode}
        />
      ))}
    </div>
  );
}
