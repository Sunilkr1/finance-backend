# Finance Data Processing and Access Control Backend

A backend API for a finance dashboard system with role-based access control, built with Node.js, Express, and SQLite.

---

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite (via better-sqlite3)
- **Other**: dotenv, uuid, nodemon

---

## Project Structure

```
finance-backend/
├── src/
│   ├── routes/          # API route definitions
│   ├── controllers/     # Request handling logic
│   ├── middleware/      # Auth and role check
│   ├── models/          # Database queries
│   └── db/              # Database setup and migration
├── database.db          # SQLite database file
├── .env                 # Environment variables
├── package.json
└── README.md
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd finance-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```
PORT=3000
```

### 4. Start the server

```bash
npm run dev
```

Server will start at `http://localhost:3000`

### 5. Create first admin user

```bash
node -e "const db = require('./src/db/database'); const {v4} = require('uuid'); const id = v4(); db.prepare('INSERT INTO users (id,name,email,role) VALUES (?,?,?,?)').run(id,'Admin User','admin@test.com','admin'); console.log('Admin ID:', id);"
```

Copy the printed ID — this will be used as your token in the Authorization header.

---

## Authentication

This project uses **mock token authentication**. Pass the user's `id` as the `Authorization` header in every request.

```
Authorization: <user-id>
```

---

## Roles and Permissions

| Action                 | Viewer | Analyst | Admin |
| ---------------------- | ------ | ------- | ----- |
| View records           | ✅     | ✅      | ✅    |
| View dashboard summary | ✅     | ✅      | ✅    |
| Create records         | ❌     | ❌      | ✅    |
| Update records         | ❌     | ❌      | ✅    |
| Delete records         | ❌     | ❌      | ✅    |
| Manage users           | ❌     | ❌      | ✅    |

---

## API Reference

### Users

| Method | Endpoint       | Role  | Description    |
| ------ | -------------- | ----- | -------------- |
| POST   | /api/users     | Admin | Create a user  |
| GET    | /api/users     | Admin | Get all users  |
| GET    | /api/users/:id | Admin | Get user by ID |
| PUT    | /api/users/:id | Admin | Update user    |

#### Create User — Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "role": "viewer"
}
```

#### Update User — Request Body

```json
{
  "name": "John Updated",
  "role": "analyst",
  "status": "inactive"
}
```

---

### Financial Records

| Method | Endpoint         | Role  | Description      |
| ------ | ---------------- | ----- | ---------------- |
| POST   | /api/records     | Admin | Create a record  |
| GET    | /api/records     | All   | Get all records  |
| GET    | /api/records/:id | All   | Get record by ID |
| PUT    | /api/records/:id | Admin | Update a record  |
| DELETE | /api/records/:id | Admin | Delete a record  |

#### Create Record — Request Body

```json
{
  "amount": 5000,
  "type": "income",
  "category": "salary",
  "date": "2026-03-01",
  "notes": "March salary"
}
```

#### Filter Records — Query Params

```
GET /api/records?type=income
GET /api/records?category=salary
GET /api/records?from=2026-03-01&to=2026-03-31
```

---

### Dashboard

| Method | Endpoint                       | Role | Description                    |
| ------ | ------------------------------ | ---- | ------------------------------ |
| GET    | /api/dashboard/summary         | All  | Total income, expense, balance |
| GET    | /api/dashboard/category-wise   | All  | Category wise totals           |
| GET    | /api/dashboard/monthly-trends  | All  | Monthly trends                 |
| GET    | /api/dashboard/recent-activity | All  | Last 5 transactions            |

#### Summary Response

```json
{
  "summary": {
    "total_income": 6000,
    "total_expense": 1500,
    "net_balance": 4500
  }
}
```

---

## Validation and Error Handling

| Status Code | Meaning                       |
| ----------- | ----------------------------- |
| 200         | Success                       |
| 201         | Created successfully          |
| 400         | Bad request / invalid input   |
| 401         | Unauthorized / missing token  |
| 403         | Forbidden / insufficient role |
| 404         | Resource not found            |
| 409         | Conflict (duplicate email)    |
| 500         | Internal server error         |

---

## Assumptions

1. **Mock Authentication** — User ID is passed directly as the Authorization header instead of JWT tokens, for simplicity.
2. **Soft Delete** — Records are not permanently deleted. A `is_deleted` flag is set to 1 instead.
3. **Admin Bootstrap** — First admin user is created manually via a terminal command since there is no public registration endpoint.
4. **Amount Validation** — Amount must always be a positive number greater than 0.
5. **Date Format** — Dates should be passed in `YYYY-MM-DD` format.
6. **No Pagination** — Record listing returns all records. Pagination was not implemented as it was listed as optional.

---

## Sample Test Flow

1. Create admin user via terminal command
2. Use admin ID as Authorization token
3. Create viewer/analyst users via POST /api/users
4. Create financial records via POST /api/records
5. View dashboard summary via GET /api/dashboard/summary
6. Test role restrictions using viewer ID
