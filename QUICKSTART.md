# Quick Start Guide

## 1️⃣ Install Dependencies

```powershell
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

## 2️⃣ Setup Database

1. Open MySQL and create database:
```sql
CREATE DATABASE taskdb;
```

2. Edit `backend/app.js` and update:
```javascript
const dbConfig = {
  host: 'localhost',
  port: 3306,
  user: 'your_username',
  password: 'your_password',
  database: 'taskdb'
};
```

## 3️⃣ Run the App

**Terminal 1 - Backend:**
```powershell
cd backend
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

## 4️⃣ Open Browser

Go to: `http://localhost:5173`

## 🎮 How to Use

1. Click **"🎨 Gamify"** button to switch to gamified mode
2. Click **"✨ Minimal"** button to switch to minimal mode
3. Add tasks using the input field
4. Check tasks to mark complete
5. Delete tasks with the delete button

That's it! 🎉
