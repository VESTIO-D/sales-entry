# Sales Entry System - Redux + MUI

Complete sales entry application with proper architecture.

## ✅ Architecture

### 1. **Redux State Management**
- Redux Toolkit for state
- Centralized store
- Actions and reducers

### 2. **Clean Code Structure**
```
src/
├── api/
│   ├── endpoints.js      # API URLs
│   └── services.js       # API calls
├── app/
│   └── store.js          # Redux store
├── features/sales/
│   ├── components/
│   │   ├── HeaderForm.jsx    # Header section
│   │   └── DetailTable.jsx   # Detail section
│   ├── salesSlice.js     # Redux slice
│   └── SalesPage.jsx     # Main page
├── App.jsx
└── main.jsx
```

### 3. **Material-UI (MUI)**
- Professional components
- Consistent styling
- Responsive design

## 🚀 Installation

```bash
cd sales-entry-redux
npm install
npm run dev
```

## 📋 Features

✅ **Two Separate Components**
- HeaderForm.jsx - Header section
- DetailTable.jsx - Detail section

✅ **Redux State Management**
- Centralized state
- Actions for all operations
- Predictable state updates

✅ **Services Layer**
- endpoints.js - All API URLs
- services.js - All API calls
- Components call services

✅ **Material-UI**
- Professional design
- Yellow theme matching design
- Responsive layout

✅ **All Functionality**
- Dynamic rows (Insert/Delete)
- Item dropdown from API
- Auto-calculations
- Form validation
- Save to database
- Print voucher

## 🏗️ Code Flow

### Data Flow:
```
Component Event 
    ↓
Service Call (services.js)
    ↓
API Request (endpoints.js)
    ↓
Redux Action Dispatch
    ↓
Redux Reducer Updates State
    ↓
Component Re-renders
```

### Example: Save Button Click
```javascript
// 1. Component event
handleSave() in SalesPage.jsx

// 2. Call service
const result = await saveVoucherService(payload);
   ↓
// 3. Service calls endpoint
axios.post(API_ENDPOINTS.SAVE_VOUCHER, payload);
   ↓
// 4. Success: Dispatch Redux action
dispatch(resetForm());
```

## 📁 File Descriptions

### API Layer
- **endpoints.js** - All API URLs in one place
- **services.js** - All API call functions

### Redux Layer
- **store.js** - Configure Redux store
- **salesSlice.js** - State, reducers, actions

### Components
- **HeaderForm.jsx** - Header section with MUI
- **DetailTable.jsx** - Detail table with MUI
- **SalesPage.jsx** - Main page, buttons, logic

## 🎯 Key Points

1. **Endpoints separated** - Easy to change API URLs
2. **Services separated** - All API logic in one place
3. **Redux for state** - Global state management
4. **Two components** - Header and Detail sections
5. **MUI for UI** - Professional appearance
6. **Clean architecture** - Easy to maintain

## 🔌 API Endpoints

```javascript
// In endpoints.js
ITEMS: 'http://84.46.255.88:3999/item'
SAVE_VOUCHER: 'http://84.46.255.88:3999/header/multiple'
```

## 🎨 UI Features

- Yellow (#ffeb3b) section headers
- MUI tables and forms
- Responsive grid layout
- Professional styling
- Button panel on right

## 📝 Usage

1. **New** - Reset form
2. **Insert** - Add row
3. **Save** - Save to database
4. **Print** - Print voucher

All features working with Redux!
