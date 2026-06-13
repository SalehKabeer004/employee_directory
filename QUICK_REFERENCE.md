# ⚡ Employee Directory - Quick Reference Cheat Sheet

## 🚀 Quick Start

```bash
cd "Employee Directory"
npm run dev
# Open http://localhost:5174
```

---

## ⌨️ Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Refresh Page | F5 or Ctrl+R |
| Hard Refresh | Ctrl+Shift+R |
| Open DevTools | F12 |
| Open Console | F12 → Console |
| Search Element | F12 → Ctrl+F |
| Close DevTools | F12 |

---

## 🎯 Feature Quick Guide

### Add Employee
1. Fill form at top
2. Click "+ Add Employee"
3. ✅ Done!

### Search
1. Type in search box
2. Results filter automatically
3. Press Ctrl+A to select all and clear

### Filter
1. Click "All Departments" dropdown
2. Select department
3. Combine with search for precision

### Edit
1. Click "✎ Edit" button
2. Modify fields
3. Click "✓ Update" or "✕ Cancel"

### Delete
1. Click "🗑 Delete" button
2. Confirm in popup
3. ✅ Employee removed

### Dark Mode
1. Click "☀️ Light" or "🌙 Dark" button
2. Theme toggles instantly
3. Preference saved

---

## 🗂️ File Location Reference

| Task | File | Location |
|------|------|----------|
| Add department | employees.js | src/data/ |
| Change colors | App.css | src/ |
| Modify form | EmployeeForm.jsx | src/components/ |
| Change logic | App.jsx | src/ |
| Initial data | employees.js | src/data/ |

---

## 💾 Console Commands

### View All Employees
```javascript
JSON.parse(localStorage.getItem("employees"))
```

### Clear All Data
```javascript
localStorage.clear();
location.reload();
```

### Check Theme
```javascript
localStorage.getItem("isDarkMode")
```

### Get Employee Count
```javascript
JSON.parse(localStorage.getItem("employees")).length
```

### Export as JSON
```javascript
copy(JSON.stringify(JSON.parse(localStorage.getItem("employees")), null, 2))
```

### Add Employee via Console
```javascript
const emp = {
  id: Date.now(),
  name: "New Person",
  email: "new@company.com",
  department: "IT",
  profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=new"
};
const list = JSON.parse(localStorage.getItem("employees"));
list.push(emp);
localStorage.setItem("employees", JSON.stringify(list));
location.reload();
```

---

## 🎨 CSS Variables

```css
--primary-color: #3b82f6        /* Blue */
--primary-dark: #1e40af         /* Dark Blue */
--secondary-color: #8b5cf6      /* Purple */
--success-color: #10b981        /* Green */
--danger-color: #ef4444         /* Red */
--warning-color: #f59e0b        /* Orange */
--light-bg: #f9fafb             /* Light */
--dark-bg: #1f2937              /* Dark */
```

---

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

---

## 🔍 Component Props

### EmployeeCard
```javascript
<EmployeeCard 
  employee={obj}           // Employee object
  onDelete={fn}           // Delete handler
  onEdit={fn}             // Edit handler
  isDarkMode={bool}       // Theme mode
/>
```

### EmployeeForm
```javascript
<EmployeeForm 
  onAddEmployee={fn}      // Add handler
  onEditEmployee={fn}     // Update handler
  editingEmployee={obj}   // Current edit (or null)
  onCancel={fn}          // Cancel edit
  isDarkMode={bool}      // Theme mode
/>
```

### SearchBar
```javascript
<SearchBar 
  searchTerm={str}        // Current search
  onSearchChange={fn}     // Search handler
  selectedDepartment={str}// Current filter
  onDepartmentChange={fn} // Filter handler
  isDarkMode={bool}       // Theme mode
/>
```

### EmployeeList
```javascript
<EmployeeList 
  employees={arr}         // Array of employees
  onDelete={fn}          // Delete handler
  onEdit={fn}            // Edit handler
  isDarkMode={bool}      // Theme mode
/>
```

---

## 🔧 Available NPM Scripts

```bash
npm run dev       # Start dev server
npm run build     # Create production build
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

---

## 📊 Data Structures

### Employee Object
```javascript
{
  id: 1234567890,                    // Unique ID (timestamp)
  name: "Alice Johnson",             // Full name
  email: "alice@company.com",        // Email
  department: "IT",                  // Department
  profilePicture: "https://..."      // Image URL
}
```

### App State
```javascript
{
  employees: [],                     // Array of employee objects
  searchTerm: "",                    // Search string
  selectedDepartment: "",            // Filter string
  editingEmployee: null,             // Editing object or null
  isDarkMode: false                  // Theme boolean
}
```

---

## 🐛 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Port 5173 in use | Vite uses 5174 automatically |
| Changes not showing | Hard refresh: `Ctrl+Shift+R` |
| Data disappeared | Check localStorage (F12) |
| Images not loading | Leave URL blank for auto-generated |
| Dark mode not saving | Clear localStorage and retry |
| Form not submitting | Check console (F12) for errors |

---

## 📚 Key Files

- `src/App.jsx` - Main app with state
- `src/App.css` - All styling
- `src/components/EmployeeForm.jsx` - Form logic
- `src/components/EmployeeCard.jsx` - Card UI
- `src/data/employees.js` - Initial data
- `index.html` - HTML template

---

## 🎨 Color Codes

| Use | Color | Code |
|-----|-------|------|
| Primary Button | Blue | #3b82f6 |
| Primary Button Hover | Dark Blue | #1e40af |
| Danger Button | Red | #ef4444 |
| Success | Green | #10b981 |
| Secondary | Purple | #8b5cf6 |

---

## 📝 Sample Employee Data

```javascript
{
  id: 1,
  name: "Alice Johnson",
  email: "alice.johnson@company.com",
  department: "IT",
  profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=alice"
}
```

---

## ✅ Feature Checklist

- [x] Display employees
- [x] Add employees
- [x] Delete employees
- [x] Search employees
- [x] Filter by department
- [x] Edit employees
- [x] Dark mode
- [x] LocalStorage
- [x] Responsive
- [x] Form validation
- [x] Employee counter
- [x] Smooth animations

---

## 📱 Test on Different Devices

### Simulate in DevTools
1. Press F12
2. Click device icon (toggle device toolbar)
3. Select device from dropdown

### Devices to Test
- iPhone 12/13/14/15
- iPad
- Galaxy S10
- Desktop

---

## 🚀 Deployment Checklist

- [ ] Run `npm run build`
- [ ] Check `dist/` folder created
- [ ] Test build: `npm run preview`
- [ ] Upload `dist/` folder to server
- [ ] Update base URL if needed
- [ ] Test on production
- [ ] Verify LocalStorage works
- [ ] Test on mobile devices

---

## 📞 Help Commands

### Check Dependencies
```bash
npm list
```

### Update Dependencies
```bash
npm update
```

### Clear Cache
```bash
npm cache clean --force
```

### Reinstall Everything
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🎓 React Concepts at a Glance

| Concept | Example |
|---------|---------|
| **useState** | `const [employees, setEmployees] = useState([])` |
| **useEffect** | `useEffect(() => { ... }, [employees])` |
| **Props** | `<Card name={emp.name} />` |
| **Events** | `onClick={handleClick}` |
| **Conditional** | `{isDarkMode ? <Dark /> : <Light />}` |
| **Lists** | `{arr.map(item => <Item key={item.id} />)}` |

---

## 🔗 Useful Links

- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **MDN Web Docs**: https://mdn.org
- **Dicebear API**: https://www.dicebear.com
- **JavaScript.info**: https://javascript.info

---

## 📄 Document Reference

- **PROJECT_DOCUMENTATION.md** → Complete documentation
- **USAGE_GUIDE.md** → User and developer guide
- **COMPLETION_SUMMARY.md** → Project summary
- **README.md** → Setup instructions

---

**Last Updated:** June 2026  
**Version:** 1.0.0

**Print this sheet for quick reference!** 📋
