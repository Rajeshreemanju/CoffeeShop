# CoffeeShop — Project Structure

## 1. Overview

CoffeeShop is a web application organized into separate modules for the customer website, administration panel, backend API, database, design assets, and project documentation.

## 2. Root Directory

```text
CoffeeShop/
├── client/
├── admin/
├── server/
├── database/
├── design/
└── docs/
```

## 3. Directory Responsibilities

### client/
Contains the customer-facing React application, including pages, reusable components, styling, product displays, cart functionality, and application state management.

### admin/
Contains the administration panel for managing products, categories, orders, customers, and other application data as implemented.

### server/
Contains the backend API and business logic.

- `config/` — Application and database configuration.
- `controllers/` — Request handling and business logic.
- `middleware/` — Request processing, authentication, and validation.
- `models/` — Data models and database operations.
- `routes/` — API endpoint definitions.
- `uploads/` — Uploaded files and images.
- `setup.js` — Backend setup entry point, if used by the project.

### database/
Contains SQL files, schema definitions, migrations, and database setup scripts.

### design/
Contains design references, UI assets, mockups, and design documentation.

### docs/
Contains project requirements, architecture, database design, API documentation, and development instructions.

## 4. Customer Application Structure

```text
client/
└── src/
    ├── assets/
    ├── components/
    ├── context/
    ├── data/
    ├── pages/
    ├── redux/
    │   ├── store.js
    │   └── slices/
    │       └── cartSlices.js
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── main.jsx
```

- `assets/` — Images, icons, and other static resources.
- `components/` — Reusable UI components.
- `context/` — React Context providers still used by the application.
- `data/` — Static or sample data.
- `pages/` — Route-level pages.
- `redux/` — Global state management using Redux Toolkit.
- `redux/store.js` — Configures the Redux store.
- `redux/slices/cartSlices.js` — Manages cart state and cart actions.
- `App.jsx` — Main application component and routing.
- `main.jsx` — React application entry point.

## 5. Documentation Files

- `Project-Structure.md` — Directory organization and responsibilities.
- `Project-Requirements.md` — Functional and technical requirements.
- `Database-Design.md` — Tables, relationships, and schema details.
- `API-Documentation.md` — Backend endpoints, request formats, and responses.

## 6. Development Notes

Keep frontend, administration, backend, database, and documentation files organized in their respective directories.

Update this document whenever the actual project structure changes.