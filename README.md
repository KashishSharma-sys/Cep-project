# 🩸 HemoLink — Blood Donation Platform

A full-stack blood donation platform connecting donors with those in need across India.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |

---

## 📁 Project Structure

```
hemolink/
├── backend/
│   ├── config/
│   │   ├── db.js          # MongoDB connection
│   │   └── seed.js        # Auto-seed data (30 blood banks + 50 donors)
│   ├── middleware/
│   │   └── auth.js        # JWT protect + authorize middleware
│   ├── models/
│   │   └── User.js        # Unified User model (donor, bloodBank, admin)
│   ├── routes/
│   │   ├── auth.js        # Register + Login routes
│   │   ├── donors.js      # Donor profile + search routes
│   │   ├── bloodbanks.js  # Blood bank profile + stock routes
│   │   └── admin.js       # Admin CRUD routes
│   ├── server.js          # Express entry point
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js    # Global auth state
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── RegisterDonor.js
│   │   │   ├── RegisterBloodBank.js
│   │   │   ├── Search.js
│   │   │   ├── DonorDashboard.js
│   │   │   ├── BloodBankDashboard.js
│   │   │   └── AdminDashboard.js
│   │   ├── utils/
│   │   │   └── api.js            # Axios instance with JWT interceptor
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── .env.example
│   └── package.json
│
├── package.json           # Root scripts
└── README.md
```

---

## ⚡ Quick Setup

### Prerequisites
- **Node.js** v16+
- **MongoDB** running locally OR MongoDB Atlas URI

### Step 1 — Clone & Install

```bash
# Install all dependencies (root + backend + frontend)
npm run install:all
```

Or manually:
```bash
# Root
npm install

# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

### Step 2 — Configure Environment

**Backend** — Create `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/hemolink
JWT_SECRET=hemolink_super_secret_jwt_key_2024
NODE_ENV=development
```

**Frontend** — Create `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

> ⚠️ The frontend uses a proxy in package.json set to `http://localhost:5000` so the `.env` file is optional for local dev.

### Step 3 — Start Development Servers

**Option A: Run both together (from root)**
```bash
npm run dev
```

**Option B: Run separately**
```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend  
npm run dev:frontend
```

### Step 4 — Access the App

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000/api |
| API Health | http://localhost:5000/api/health |

---

## 🌱 Auto-Seeded Data

On first server start, HemoLink auto-seeds:

| Type | Count | Details |
|------|-------|---------|
| Blood Banks | 10 | Nagpur |
| Blood Banks | 20 | Other Indian cities |
| Donors | 50 | Across major cities |
| Admin | 1 | admin@hemolink.com |

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hemolink.com | admin123 |
| Donor | rahul.sharma@gmail.com | password123 |
| Blood Bank | redcross.ngp@hemolink.com | password123 |

---

## 🛣 API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register/donor | Register donor |
| POST | /api/auth/register/bloodbank | Register blood bank |
| POST | /api/auth/login | Login (all roles) |
| GET | /api/auth/me | Get current user |

### Donors
| Method | Route | Access |
|--------|-------|--------|
| GET | /api/donors/profile | Donor only |
| PUT | /api/donors/profile | Donor only |
| GET | /api/donors/search?bloodGroup=A+&city=Nagpur | Public |

### Blood Banks
| Method | Route | Access |
|--------|-------|--------|
| GET | /api/bloodbanks/profile | Blood Bank only |
| PUT | /api/bloodbanks/stock | Blood Bank only |
| GET | /api/bloodbanks/all | Public |

### Admin
| Method | Route | Access |
|--------|-------|--------|
| GET | /api/admin/users | Admin only |
| GET | /api/admin/users?role=donor | Admin only |
| GET | /api/admin/stats | Admin only |
| DELETE | /api/admin/users/:id | Admin only |

---

## ✨ Features

- ✅ Donor & Blood Bank registration with bcrypt password hashing
- ✅ JWT-based authentication with role-based access control
- ✅ Donor dashboard with auto status management (90-day rule)
- ✅ Blood bank dashboard with stock management
- ✅ Smart search: donors first → fallback to blood banks
- ✅ Admin dashboard with stats and user management
- ✅ Auto-seeded with 81 records on first start
- ✅ Responsive UI with dark theme

---

## 🏗 Status Logic

```
If lastDonationDate is within 90 days:
  → status = "unavailable"
Else:
  → status = "available"
```

This is calculated automatically whenever a donor updates their `lastDonationDate`.

---

## 🔍 Search Logic

```
1. Search donors by bloodGroup + city with status = "available"
   → If found: return donors list

2. If no donors found (FALLBACK):
   → Search blood banks in same city
   → Where bloodStock[bloodGroup] > 0
   → Return blood banks with available units
```
