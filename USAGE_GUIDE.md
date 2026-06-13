# Employee Directory - Usage Guide & Code Examples

## 🎯 Quick Start Guide

### Running the Application

1. **Open Terminal in the project folder**
   ```bash
   cd "Employee Directory"
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to: `http://localhost:5174`
   - The application will load with 6 default employees

---

## 📖 User Guide

### Main Interface Layout

```
┌─────────────────────────────────────────┐
│  👥 Employee Directory    🌙 Dark Mode  │  ← Header with Theme Toggle
├─────────────────────────────────────────┤
│                                         │
│  [Add New Employee Form Section]        │  ← Add/Edit Employees
│                                         │
├─────────────────────────────────────────┤
│  Search box    [Department Filter]      │  ← Search & Filter
│  Showing X of Y employees               │
├─────────────────────────────────────────┤
│                                         │
│  [Employee Card] [Employee Card]       │
│  [Employee Card] [Employee Card]       │  ← Employee Grid
│                                         │
├─────────────────────────────────────────┤
│  © 2026 Employee Directory              │  ← Footer
└─────────────────────────────────────────┘
```

---

## 🚀 Feature Guide with Examples

### 1. Adding an Employee

**Steps:**
1. Scroll to the top form section
2. Enter employee details:
   - **Name**: Full name (required)
   - **Email**: Valid email address (required)
   - **Department**: Select from dropdown (default: IT)
   - **Profile Picture**: Leave blank for auto-generated or enter image URL

**Example Entry:**
```
Name:      John Developer
Email:     john.dev@company.com
Dept:      IT
Picture:   [Leave blank]
```

**Result:** New employee card appears in the grid with auto-generated avatar

---

### 2. Searching for Employees

**How it works:**
- Real-time search as you type
- Case-insensitive matching
- Searches by employee name only

**Examples:**
```
Search "alice"    → Shows: Alice Johnson
Search "bob"      → Shows: Bob Smith
Search "david"    → Shows: David Brown
Search "xxx"      → Shows: No employees found
```

---

### 3. Filtering by Department

**Departments Available:**
- IT
- HR
- Marketing
- Finance
- Operations
- Sales

**Examples:**
```
Filter "IT"        → Shows: Alice Johnson, David Brown, Sarah Anderson
Filter "HR"        → Shows: Bob Smith
Filter "Marketing" → Shows: Carol Williams, Frank Miller
Filter "All"       → Shows: All employees (6-7 total)
```

---

### 4. Combining Search + Filter

**How it works:**
- Applies both search AND filter simultaneously
- More specific results

**Examples:**
```
Search "alice" + Filter "IT"      → Shows: Alice Johnson (1 result)
Search "bob" + Filter "Marketing" → Shows: No employees (Bob is HR)
Search "a" + Filter "IT"          → Shows: Alice Johnson, David Brown, Sarah Anderson
```

---

### 5. Editing Employee Information

**Steps:**
1. Find the employee card
2. Click the "✎ Edit" button
3. Form scrolls to top and populates with employee data
4. Modify any fields
5. Click "✓ Update Employee" or "✕ Cancel"

**Example:**
```
Original: Alice Johnson, alice.johnson@company.com, IT
Update:   Alice Smith, alice.smith@company.com, HR
Result:   Employee details updated immediately
```

---

### 6. Deleting Employees

**Steps:**
1. Find the employee card
2. Click the "🗑 Delete" button
3. Confirm in the popup dialog
4. Employee is removed from the list

**Important:** This action is reversible only through page refresh if you haven't closed the browser (due to localStorage)

---

### 7. Dark/Light Mode Toggle

**How to Switch:**
- Click button in top-right corner
- "🌙 Dark" button = Light mode active (click to go dark)
- "☀️ Light" button = Dark mode active (click to go light)

**What Changes:**
- Background colors (light gray ↔ dark gray)
- Text colors (dark ↔ light)
- All cards and components
- Form fields
- Buttons and controls

**Persistence:**
- Your preference is saved
- Returns to your choice on next visit

---

## 💾 Data Persistence

### What Gets Saved?

**1. Employee List**
```javascript
// Automatically saved as:
{
  localStorage.getItem("employees")
  // Returns: JSON array of all employees
}

// Example structure:
[
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@company.com",
    department: "IT",
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=alice"
  },
  // ... more employees
]
```

**2. Theme Preference**
```javascript
// Automatically saved as:
{
  localStorage.getItem("isDarkMode")
  // Returns: true (dark) or false (light)
}
```

### How to Clear All Data

**Using Browser DevTools:**
1. Press `F12` to open DevTools
2. Go to `Application` tab
3. Click `Local Storage` in sidebar
4. Find your domain (e.g., `localhost:5174`)
5. Delete keys:
   - `employees`
   - `isDarkMode`
6. Refresh page (F5)

**Using Console:**
```javascript
// Clear employees
localStorage.removeItem("employees");

// Clear theme
localStorage.removeItem("isDarkMode");

// Clear all
localStorage.clear();

// Reload page
location.reload();
```

---

## 🎨 Customization Guide

### Modifying Initial Employee Data

**File:** `src/data/employees.js`

```javascript
export const initialEmployees = [
  {
    id: 1,
    name: "Your Name",
    email: "your.email@company.com",
    department: "IT",
    profilePicture: "https://your-image-url.com/picture.jpg",
  },
  // Add more employees here
];
```

### Adding New Departments

**File:** `src/data/employees.js`

```javascript
export const departments = [
  "IT", 
  "HR", 
  "Marketing", 
  "Finance", 
  "Operations", 
  "Sales",
  "Sales Engineering",  // Add new
  "Legal",              // Add new
];
```

### Changing Color Scheme

**File:** `src/App.css`

```css
:root {
  --primary-color: #3b82f6;        /* Blue */
  --primary-dark: #1e40af;         /* Dark Blue */
  --secondary-color: #8b5cf6;      /* Purple */
  --success-color: #10b981;        /* Green */
  --danger-color: #ef4444;         /* Red */
  --warning-color: #f59e0b;        /* Orange */
  
  /* Modify these to change theme colors */
}
```

---

## 🔍 Component Architecture

### Component Hierarchy

```
App.jsx (Main Component)
├── EmployeeForm (Add/Edit employees)
├── SearchBar (Search & filter)
├── EmployeeList (List container)
│   └── EmployeeCard x N (Individual cards)
└── Footer
```

### Data Flow

```
App State
├── employees → EmployeeList → EmployeeCard
├── searchTerm → SearchBar & EmployeeList
├── selectedDepartment → SearchBar & EmployeeList
├── editingEmployee → EmployeeForm
└── isDarkMode → All Components
```

---

## 🛠️ Common Tasks

### Task 1: Add a New Employee via Console

```javascript
// Click F12 to open console, then:
const newEmployee = {
  id: Date.now(),
  name: "Jane Smith",
  email: "jane.smith@company.com",
  department: "Finance",
  profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=jane"
};

const employees = JSON.parse(localStorage.getItem("employees"));
employees.push(newEmployee);
localStorage.setItem("employees", JSON.stringify(employees));
location.reload();
```

### Task 2: Export All Employees as JSON

```javascript
// Copy to clipboard:
copy(JSON.stringify(JSON.parse(localStorage.getItem("employees")), null, 2));

// Or download as file:
const data = localStorage.getItem("employees");
const blob = new Blob([data], { type: "application/json" });
const url = URL.createObjectURL(blob);
const a = document.createElement("a");
a.href = url;
a.download = "employees.json";
a.click();
```

### Task 3: Count Employees by Department

```javascript
// In console:
const employees = JSON.parse(localStorage.getItem("employees"));
const byDept = employees.reduce((acc, emp) => {
  acc[emp.department] = (acc[emp.department] || 0) + 1;
  return acc;
}, {});
console.table(byDept);
```

### Task 4: Find Employee by Email

```javascript
// In console:
const employees = JSON.parse(localStorage.getItem("employees"));
const emp = employees.find(e => e.email === "alice.johnson@company.com");
console.log(emp);
```

---

## ⚙️ Developer Info

### Project Structure Overview

```
src/
├── App.jsx
│   └── State Management
│       ├── employees (array)
│       ├── searchTerm (string)
│       ├── selectedDepartment (string)
│       ├── editingEmployee (object | null)
│       └── isDarkMode (boolean)
│
├── components/
│   ├── EmployeeForm.jsx
│   │   └── Form validation & employee creation
│   │
│   ├── EmployeeCard.jsx
│   │   └── Individual card UI & actions
│   │
│   ├── EmployeeList.jsx
│   │   └── Grid layout for cards
│   │
│   └── SearchBar.jsx
│       └── Search input & department filter
│
├── data/
│   └── employees.js
│       └── Initial data & department list
│
├── App.css
│   └── All styling (light & dark modes)
│
├── index.css
│   └── Global styles & resets
│
└── main.jsx
    └── React entry point
```

### Available Scripts

```bash
npm run dev       # Start development server (Vite)
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

---

## 📚 Learning Path

If you're learning React, follow this order:

1. **Understand Components**
   - Read: `src/App.jsx`
   - Read: `src/components/EmployeeCard.jsx`

2. **Learn State Management**
   - Read: `src/App.jsx` useState hooks
   - Trace data flow to components

3. **Form Handling**
   - Read: `src/components/EmployeeForm.jsx`
   - Understand: Form validation & submission

4. **Effects & Side Effects**
   - Read: `src/App.jsx` useEffect hooks
   - Understand: LocalStorage persistence

5. **Styling & Responsive Design**
   - Read: `src/App.css`
   - Understand: Media queries & grid layout

---

## 🎓 React Hooks Used

### useState
```javascript
const [employees, setEmployees] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [isDarkMode, setIsDarkMode] = useState(false);
```

### useEffect
```javascript
// Save to localStorage when employees change
useEffect(() => {
  localStorage.setItem("employees", JSON.stringify(employees));
}, [employees]);

// Save theme preference
useEffect(() => {
  localStorage.setItem("isDarkMode", JSON.stringify(isDarkMode));
  document.body.className = isDarkMode ? "dark-mode" : "light-mode";
}, [isDarkMode]);
```

---

## 🐛 Debugging Tips

### Check Employee Data
```javascript
// In browser console:
console.log(JSON.parse(localStorage.getItem("employees")));
```

### Monitor State Changes
```javascript
// Add to App.jsx useEffect:
useEffect(() => {
  console.log("Employees updated:", employees);
}, [employees]);
```

### Check Theme Setting
```javascript
// In browser console:
console.log("Dark mode:", localStorage.getItem("isDarkMode"));
```

---

## 🚀 Performance Tips

1. **Lazy Load Images**
   - Profile pictures use Dicebear API (fast CDN)

2. **Optimize Filtering**
   - Filter happens in component (fast for <1000 employees)
   - For larger lists, consider pagination

3. **LocalStorage Size**
   - Typical limit: 5-10MB per domain
   - Current app uses: ~2KB per employee
   - Can store ~500,000+ employees safely

---

## 📞 Getting Help

### If Something Doesn't Work:

1. **Check Browser Console** (F12)
   - Look for red error messages
   - Red errors are usually helpful

2. **Verify LocalStorage**
   ```javascript
   // Check what's saved
   console.log(localStorage);
   ```

3. **Hard Refresh**
   - Windows/Linux: `Ctrl+Shift+R`
   - Mac: `Cmd+Shift+R`

4. **Clear Everything**
   - `localStorage.clear()` in console
   - Refresh page to reload defaults

---

## 📋 Checklist for Features

- ✅ Display 6 default employees
- ✅ Add new employees with form
- ✅ Delete employees with confirmation
- ✅ Search by name (real-time)
- ✅ Filter by department
- ✅ Edit employee details
- ✅ Dark/Light mode toggle
- ✅ LocalStorage persistence
- ✅ Responsive design (Desktop/Tablet/Mobile)
- ✅ Beautiful UI with gradients
- ✅ Smooth animations
- ✅ Form validation
- ✅ Employee counter
- ✅ Professional styling

---

**Happy coding! 🎉**

*For more information, see PROJECT_DOCUMENTATION.md*
