# Teamora ── Premium HR & Employee Management System

Teamora is a state-of-the-art, high-fidelity Employee Management System built with a secure Node.js & Express backend, robust MongoDB databases, and an elegant, glassmorphic single-page frontend.

Designed with beautiful dark-mode aesthetics, custom color palettes, and responsive layouts, Teamora offers smooth micro-animations and deep real-time corporate workforce intelligence.

---

## 💎 Premium Design & Key Features

*   **🔒 Glassmorphic Security Gate**: Restricts all dashboard segments and secure employee registers behind an authorization viewport requiring valid administrator credentials.
*   **⚡ High-Fidelity SPA Navigation**: Seamless view transitions between the operational **Dashboard** and the **Analytics** console with fade-in animations and smart search/filter bar adaptation.
*   **📊 Dynamic Workforce Analytics**:
    *   *Workforce Distribution*: Real-time employee headcount by department represented in responsive, colored progress bars.
    *   *Departmental Budgets*: Accurate Indian Rupee (₹) salary cost tracking displaying dynamic budget sizes per operational branch.
    *   *Employment Status Ratio*: Availability ratio chart tracking Active, On Leave, and Terminated staff.
    *   *Top Earners Leaderboard*: Competitive pay rank board displaying top-compensated specialists.
*   **💼 Workforce Register**: Full CRUD capabilities to view, add, edit, and delete employee profiles.
*   **🎨 Dynamic HSL Monograms**: Automatically generates beautiful, highly-saturated initials avatars based on hashed name values when custom profile URLs are omitted.
*   **🌗 Adaptive Themes**: Sleek dark and light modes, synchronized with local browser storage.
*   **🇮🇳 Indian Rupees (INR)**: Tailored salary numbers utilizing custom Indian numbering rules (e.g. ₹ Lakhs/Crores) and Lucide Indian Rupee indicators.

---

## 🛠️ Technology Stack

*   **Backend**: Node.js, Express.js, Mongoose ODM
*   **Database**: MongoDB (Local or Atlas)
*   **Frontend**: Vanilla HTML5, CSS3 Grid/Flexbox, ES6+ JavaScript
*   **Icons**: Lucide Icons CDN
*   **Fonts**: Inter & Outfit via Google Fonts

---

## 🚀 Setup & Installation

### 1. Prerequisites
Ensure you have the following installed on your system:
*   [Node.js](https://nodejs.org/) (v16.0.0 or higher recommended)
*   [MongoDB Community Server](https://www.mongodb.com/try/download/community) (running locally on port `27017`)

### 2. Environment Variables
Create a file named `.env` in the root directory and configure your ports and database connection:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/nexus_staff
NODE_ENV=development
```

### 3. Install Dependencies
Run the command below in the project directory to pull packages:
```bash
npm install
```

### 4. Seed Mock Data
Teamora includes a custom seeder script to populate your database with 30 realistic Indian employee profiles complete with INR salaries, diverse roles, and departments:
```bash
node seeder.js
```

### 5. Launch the Application
Start the development server with hot-reload monitoring (via `nodemon`):
```bash
npm run dev
```

Once running, navigate to **`http://localhost:5000`** in your web browser.

### 🔑 Authentication Gate
By default, Teamora is secured behind an authorization gate. The initial access credentials are:
*   **Username**: `admin`
*   **Password**: `admin`

---

## 🔌 API Endpoints Reference

The backend exposes a highly standardized RESTful API:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **`GET`** | `/api/employees` | Fetch employee list (supports search, department, and status filters) |
| **`GET`** | `/api/employees/:id` | Fetch details for a specific employee record |
| **`POST`** | `/api/employees` | Onboard a new employee profile |
| **`PUT`** | `/api/employees/:id` | Modify an existing employee profile |
| **`DELETE`** | `/api/employees/:id` | Terminate/delete an employee register |

---

## 📁 File Structure

```
c:\Users\sahil\OneDrive\Desktop\Management_System\
  ├── package.json          # Node configurations & package scripts
  ├── server.js             # Express application & service binder
  ├── .env                  # Environment values
  ├── config/
  │     └── db.js           # Database Mongoose connector logic
  ├── models/
  │     └── Employee.js     # Employee database Schema rules
  ├── routes/
  │     └── employeeRoutes.js # REST API Router endpoints
  ├── public/
  │     ├── index.html      # SPA structure & HTML viewport layout
  │     ├── css/
  │     │     └── style.css # Design system & chart widgets styling
  │     ├── js/
  │     │     └── app.js    # SPA logic, fetch queries, & charts engine
  │     └── img/
  │           └── logo_icon.png # Transparent branding emblem
  └── seeder.js             # 30+ Employee Indian mock data generator
```
