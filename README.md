# Full-Stack Authentication System

## Folder Structure

```
task/
├── backend/
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── utils/
│   │   └── email.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── ProtectedRoute.jsx
    │   ├── hooks/
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Profile.jsx
    │   │   ├── Register.jsx
    │   │   └── VerifyEmail.jsx
    │   ├── services/
    │   │   └── api.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running (or a MongoDB URI)

### 1. Backend Setup

Open a terminal and navigate to the `backend` folder:
```bash
cd backend
```

Install the dependencies:
```bash
npm install
```

Configure Environment Variables:
Make sure the `.env` file in the `backend` folder is populated with your values.

Example `.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/auth_db
JWT_SECRET=super_secret_jwt_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```
*(Make sure you use a valid Gmail account and App Password for `EMAIL_PASS` to test email verification!)*

Start the backend development server:
```bash
npm run dev
# (or just `node server.js` if nodemon is not used)
```
The server should run on `http://localhost:5000`.

### 2. Frontend Setup

Open another terminal and navigate to the `frontend` folder:
```bash
cd frontend
```

Install the dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```

Visit the frontend at `http://localhost:5173`.

## Features implemented:
- Registration with bcrypt hashed passwords.
- Email Verification via Nodemailer/Gmail SMTP.
- Login with JWT generation.
- Accessing protected profile routes with TanStack Query.
- Responsive modern UI using Tailwind CSS.
- Completely clean structure with minimal code layout.
