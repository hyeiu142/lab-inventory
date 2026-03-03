# Laboratory Equipment Inventory

A full-stack web application for managing laboratory equipment and assets. Track microscopes, oscilloscopes, balances, and other lab instruments with real-time status monitoring.

![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18-green.svg)
![React](https://img.shields.io/badge/react-18-61DAFB.svg)

---

## Features

- **Equipment Tracking** — Record Item Name, Category, Storage Location, and Status for each asset
- **Status Management** — Three status levels: `Available`, `In Use`, `Under Repair`
- **Search & Filter** — Filter by keyword, status, or location in real time
- **Add / Edit / Delete** — Full CRUD operations via a clean modal interface
- **Stats Dashboard** — At-a-glance counters for total, available, in-use, and under-repair items
- **Responsive UI** — Works on desktop and tablet screens

---

## Tech Stack

| Layer     | Technology          |
|-----------|---------------------|
| Backend   | Node.js + Express   |
| Frontend  | React 18 + Vite     |
| Styling   | Tailwind CSS        |
| Icons     | Lucide React        |
| HTTP      | Axios               |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### 1. Clone the repository

```bash
git clone https://github.com/your-org/lab-inventory.git
cd lab-inventory
```

### 2. Start the Backend

```bash
cd backend
npm install
npm start
```

The API server starts on **http://localhost:3001**.

### 3. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend starts on **http://localhost:5173**.

---

## API Reference

| Method | Endpoint              | Description                         |
|--------|-----------------------|-------------------------------------|
| GET    | `/api/inventory`      | List all items (supports `?search=`, `?status=`, `?location=`) |
| GET    | `/api/inventory/:id`  | Get a single item                   |
| POST   | `/api/inventory`      | Create a new item                   |
| PUT    | `/api/inventory/:id`  | Update an item                      |
| DELETE | `/api/inventory/:id`  | Delete an item                      |
| GET    | `/api/stats`          | Get inventory summary statistics    |

### Item Schema

```json
{
  "id": 1,
  "name": "Olympus CX23 Microscope",
  "category": "Microscopes",
  "location": "Lab A - Shelf 1",
  "status": "Available"
}
```

Valid values for `status`: `"Available"`, `"In Use"`, `"Under Repair"`

---

## Project Structure

```
lab-inventory/
├── LICENSE
├── README.md
├── backend/
│   ├── package.json
│   └── server.js          # Express API server
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        └── components/
            ├── StatsBar.jsx
            ├── SearchFilter.jsx
            ├── InventoryTable.jsx
            ├── StatusBadge.jsx
            ├── ItemModal.jsx
            └── DeleteConfirmModal.jsx
```

---

## Open Source Inventory

This project is built with the following open-source libraries:

| Package         | Version  | License | Usage                                |
|-----------------|----------|---------|--------------------------------------|
| **Express**     | ^4.18.2  | MIT     | Backend HTTP server and routing      |
| **Cors**        | ^2.8.5   | MIT     | Cross-origin resource sharing        |
| **Body-parser** | ^1.20.2  | MIT     | Request body parsing middleware      |
| **React**       | ^18.2.0  | MIT     | Frontend UI library                  |
| **Vite**        | ^5.1.4   | MIT     | Frontend build tool and dev server   |
| **Tailwind CSS**| ^3.4.1   | MIT     | Utility-first CSS framework          |
| **Lucide React**| ^0.344.0 | ISC     | SVG icon components for React        |
| **Axios**       | ^1.6.7   | MIT     | HTTP client for API requests         |

---

## License

This project is licensed under the **Apache License 2.0**.  
See the [LICENSE](./LICENSE) file for full details.

```
Copyright 2026 Lab Inventory Contributors

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0
```
