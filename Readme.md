# 📚 School Management API

A Node.js + TypeScript API to manage school data with location-based sorting.

---

## 🚀 Features

* Add new schools
* Get list of schools sorted by proximity
* Distance calculated using Haversine formula
* Clean MVC architecture
* Custom logger implementation

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* TypeScript
* MariaDB / MySQL

---

## 📦 Installation

```bash
git clone https://github.com/abhiramSharma2002/school-api.git
cd school-api
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=school_db
DB_PORT=3306
```

---

## 🛢️ Database Setup

```sql
CREATE DATABASE school_db;

USE school_db;

CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  address VARCHAR(255),
  latitude DOUBLE,
  longitude DOUBLE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## ▶️ Run Project

```bash
npm run dev
```

---

## 📌 API Endpoints

### ➤ Add School

```http
POST /api/addSchool
```

**Body:**

```json
{
  "name": "ABC School",
  "address": "Delhi",
  "latitude": 28.6139,
  "longitude": 77.2090
}
```

---

### ➤ List Schools

```http
GET /api/listSchools?latitude=28.61&longitude=77.20
```

---

## 🧪 Postman Collection

Exported collection included for testing APIs.

---

## 🌍 Deployment

Can be deployed on Railway / Render with cloud database.

---

## 🧠 Author

Abhiram Sharma
