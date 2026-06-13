import { useState, useEffect } from "react";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import SearchBar from "./components/SearchBar";
import { initialEmployees } from "./data/employees";
import "./App.css";

export default function App() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");
    return savedEmployees ? JSON.parse(savedEmployees) : initialEmployees;
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("isDarkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  // Save employees to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // Save theme preference to localStorage
  useEffect(() => {
    localStorage.setItem("isDarkMode", JSON.stringify(isDarkMode));
    document.body.className = isDarkMode ? "dark-mode" : "light-mode";
  }, [isDarkMode]);

  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);
  };

  const deleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  const editEmployee = (updatedEmployee) => {
    setEmployees(
      employees.map((emp) => (emp.id === updatedEmployee.id ? updatedEmployee : emp))
    );
    setEditingEmployee(null);
  };

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingEmployee(null);
  };

  // Filter employees based on search and department
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = employee.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesDepartment =
      selectedDepartment === "" || employee.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  return (
    <div className={`app ${isDarkMode ? "dark" : ""}`}>
      <header className={`app-header ${isDarkMode ? "dark" : ""}`}>
        <div className="header-content">
          <div className="header-title">
            <h1>👥 Employee Directory</h1>
            <p className="subtitle">Manage your company employees efficiently</p>
          </div>
          <button
            className={`theme-toggle ${isDarkMode ? "dark" : ""}`}
            onClick={() => setIsDarkMode(!isDarkMode)}
            title="Toggle dark mode"
          >
            {isDarkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {/* Form Section */}
          <section className="form-section">
            <EmployeeForm
              onAddEmployee={addEmployee}
              onEditEmployee={editEmployee}
              editingEmployee={editingEmployee}
              onCancel={handleCancelEdit}
              isDarkMode={isDarkMode}
            />
          </section>

          {/* Search and Filter Section */}
          <section className="search-section">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedDepartment={selectedDepartment}
              onDepartmentChange={setSelectedDepartment}
              isDarkMode={isDarkMode}
            />
            <div className="results-count">
              Showing {filteredEmployees.length} of {employees.length} employees
            </div>
          </section>

          {/* Employee List Section */}
          <section className="list-section">
            <EmployeeList
              employees={filteredEmployees}
              onDelete={deleteEmployee}
              onEdit={handleEditClick}
              isDarkMode={isDarkMode}
            />
          </section>
        </div>
      </main>

      <footer className={`app-footer ${isDarkMode ? "dark" : ""}`}>
        <p>© 2026 Employee Directory. All rights reserved.</p>
      </footer>
    </div>
  );
}
