# NoteVault — Scalable REST API with JWT Auth & RBAC

A production-ready full-stack Notes application built as a Backend Developer Internship Assignment.

**Stack:** Node.js · Express · MongoDB Atlas · JWT · React (Vite) · Swagger

---

## 📁 Folder Structure

```
notes-api/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                  # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── auth.controller.js     # register, login, getMe
│   │   │   ├── note.controller.js     # CRUD for notes
│   │   │   └── user.controller.js     # Admin user management
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js     # JWT protect middleware
│   │   │   ├── role.middleware.js     # RBAC authorize middleware
│   │   │   ├── errorHandler.js        # Global error handler
│   │   │   └── notFound.js            # 404 handler
│   │   ├── models/
│   │   │   ├── User.model.js          # Mongoose User schema
│   │   │   └── Note.model.js          # Mongoose Note schema
│   │   ├── routes/v1/
│   │   │   ├── auth.routes.js         # /api/v1/auth/*
│   │   │   ├── note.routes.js         # /api/v1/notes/*
│   │   │   └── user.routes.js         # /api/v1/users/* (admin)
│   │   ├── swagger/
│   │   │   └── swaggerConfig.js       # OpenAPI 3.0 spec
│   │   ├── utils/
│   │   │   ├── AppError.js            # Custom error class
│   │   │   ├── asyncHandler.js        # Async try-catch wrapper
│   │   │   ├── generateToken.js       # JWT generator
│   │   │   └── logger.js              # Winston logger
│   │   ├── validators/
│   │   │   ├── auth.validator.js      # Input rules for auth
│   │   │   ├── note.validator.js      # Input rules for notes
│   │   │   └── validate.js            # Validation error checker
│   │   ├── app.js                     # Express app setup
│   │   └── server.js                  # Entry point
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   ├── axiosClient.js         # Axios instance with interceptors
    │   │   ├── auth.api.js            # Auth API calls
    │   │   └── notes.api.js           # Notes API calls
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── Navbar.jsx
    │   │   │   ├── Spinner.jsx
    │   │   │   ├── ProtectedRoute.jsx
    │   │   │   └── PublicRoute.jsx
    │   │   └── notes/
    │   │       ├── NoteCard.jsx
    │   │       ├── NoteModal.jsx
    │   │       └── DeleteConfirm.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx        # Global auth state
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── DashboardPage.jsx
    │   ├── styles/
    │   │   └── global.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    └── package.json
```

---

## 🔌 API Endpoints

| Method | Endpoint                  | Auth Required | Role    | Description                    |
|--------|---------------------------|:-------------:|:-------:|--------------------------------|
| POST   | /api/v1/auth/register     | ❌            | Public  | Register new user               |
| POST   | /api/v1/auth/login        | ❌            | Public  | Login, returns JWT              |
| GET    | /api/v1/auth/me           | ✅            | Any     | Get logged-in user profile      |
| GET    | /api/v1/notes             | ✅            | Any     | Get notes (user=own, admin=all)|
| POST   | /api/v1/notes             | ✅            | Any     | Create a note                   |
| GET    | /api/v1/notes/:id         | ✅            | Any     | Get single note                 |
| PUT    | /api/v1/notes/:id         | ✅            | Any     | Update a note                   |
| DELETE | /api/v1/notes/:id         | ✅            | Any     | Delete a note                   |
| GET    | /api/v1/users             | ✅            | Admin   | Get all users                   |
| GET    | /api/v1/users/:id         | ✅            | Admin   | Get user by ID                  |
| DELETE | /api/v1/users/:id         | ✅            | Admin   | Delete a user                   |
| GET    | /health                   | ❌            | Public  | API health check                |
| GET    | /api/v1/docs              | ❌            | Public  | Swagger documentation           |

---

## 🚀 Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

Backend runs at: `http://localhost:5000`
Swagger docs: `http://localhost:5000/api/v1/docs`

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api/v1
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🗄️ MongoDB Schemas

### User Schema
```js
{
  name:      String (required, 2-50 chars)
  email:     String (required, unique, lowercase)
  password:  String (required, min 6 chars, bcrypt hashed, select: false)
  role:      String (enum: ['user', 'admin'], default: 'user')
  createdAt: Date   (auto, timestamps: true)
  updatedAt: Date   (auto, timestamps: true)
}
Indexes: { email: 1 }
```

### Note Schema
```js
{
  title:     String (required, 1-100 chars)
  content:   String (required, max 5000 chars)
  userId:    ObjectId (ref: 'User', required)
  createdAt: Date   (auto, timestamps: true)
  updatedAt: Date   (auto, timestamps: true)
}
Indexes: { userId: 1, createdAt: -1 }
```

---

## 🔐 Authentication Flow

1. User registers → password hashed with bcrypt (salt rounds: 12) → stored in MongoDB
2. User logs in → password compared with bcrypt.compare() → JWT signed and returned
3. Client stores JWT in localStorage
4. Every protected request sends `Authorization: Bearer <token>` header
5. `protect` middleware verifies JWT with jsonwebtoken → attaches `req.user`
6. `authorize(role)` middleware checks `req.user.role` for RBAC

---

## 🛡️ Role-Based Access Control

| Action                        | User | Admin |
|-------------------------------|:----:|:-----:|
| View own notes                | ✅   | ✅    |
| View ALL notes                | ❌   | ✅    |
| Create notes                  | ✅   | ✅    |
| Edit own notes                | ✅   | ✅    |
| Edit any note                 | ❌   | ✅    |
| Delete own notes              | ✅   | ✅    |
| Delete any note               | ❌   | ✅    |
| Manage users (list, delete)   | ❌   | ✅    |

---

## ⚙️ Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_here
JWT_EXPIRES_IN=7d
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api/v1
```

---

## 📦 Deployment

### Backend — Render.com (Free)

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Set the following:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node src/server.js`
5. Add Environment Variables (from your .env)
6. Deploy

### Frontend — Vercel (Free)

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Set:
   - **Root Directory:** `frontend`
   - **Framework:** Vite
4. Add Environment Variable: `VITE_API_URL=https://your-render-backend.onrender.com/api/v1`
5. Deploy

### MongoDB Atlas Setup

1. Create free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a cluster (M0 free tier)
3. Create database user: Security → Database Access
4. Whitelist all IPs: Security → Network Access → `0.0.0.0/0`
5. Get connection string: Clusters → Connect → Drivers → Node.js
6. Replace `<password>` with your DB user password

---

## 📈 Scalability Notes

### Current Architecture (Monolith)
Suitable for this project and small-to-medium load.

### When to Scale — Microservices

Split into independent services:
- **Auth Service** — handles registration, login, token issuance
- **Notes Service** — CRUD for notes
- **User Service** — admin user management
- **API Gateway** — single entry point (Kong, AWS API Gateway)

Each service runs independently, scales independently, and can be deployed/updated without affecting others.

### Add Redis for Performance

```
Use Redis for:
1. JWT token blacklisting (on logout)
2. Session caching (avoid DB hit on every request)
3. Rate limiting (store counts in Redis instead of memory)
4. Note caching (cache getNotes results for 60s)
```

```js
// Example: Cache notes for 60 seconds
const cached = await redis.get(`notes:${userId}`);
if (cached) return JSON.parse(cached);
const notes = await Note.find({ userId });
await redis.setEx(`notes:${userId}`, 60, JSON.stringify(notes));
```

### Load Balancer

Use Nginx or AWS ALB to distribute traffic across multiple Node.js instances:

```nginx
upstream api_servers {
  server node1:5000;
  server node2:5000;
  server node3:5000;
}

server {
  location /api {
    proxy_pass http://api_servers;
  }
}
```

Run Node.js with PM2 cluster mode:
```bash
pm2 start src/server.js -i max  # Uses all CPU cores
```

### Database Scaling

- **Read replicas** — offload read traffic from primary
- **Atlas auto-scaling** — automatic storage and compute scaling
- **Sharding** — partition data by userId for very large datasets
- **Indexes** — already added on email, userId+createdAt for query performance

---

## 🧪 Testing the API

### Quick Test with curl

```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"secret123"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"secret123"}'

# Create Note (replace TOKEN)
curl -X POST http://localhost:5000/api/v1/notes \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"My First Note","content":"Hello World!"}'
```

---

## 🎯 Key Interview Talking Points

1. **Why JWT over sessions?** — Stateless, scales horizontally without session store
2. **Why bcrypt?** — Slow hashing algorithm designed for passwords; salt prevents rainbow tables
3. **Why asyncHandler?** — DRY principle; avoids repetitive try-catch in every controller
4. **Why express-validator?** — Separates validation logic from business logic; reusable
5. **Why index on userId?** — Notes queries always filter by userId; without index = full collection scan
6. **Why helmet?** — Sets 14 security-related HTTP headers automatically
7. **Why rate limiting?** — Prevents brute force attacks on login endpoint
8. **Why API versioning (/v1)?** — Allows breaking changes without breaking existing clients

---

## 📝 License

MIT — Free to use for learning and internship assignments.
