# Task List Management Website - Lab 12

A simple task management web application with **two design modes**: Minimalist and Gamified.

## 🎯 Project Overview

This project reconciles two conflicting design requirements by implementing a **toggle switch** that allows users to dynamically switch between:

1. **Minimalist Mode**: Clean, light UI with minimal interactions
2. **Gamified Mode**: Dark, vibrant UI with animations and gamification elements

## 🛠️ Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: MySQL

## 📁 Project Structure

```
├── frontend/           # React Vite application
│   ├── src/
│   │   ├── App.jsx    # Main component with theme toggle
│   │   └── App.css    # Styles for both modes
│   └── package.json
│
└── backend/           # Express server
    ├── app.js        # Main server file with API routes
    └── package.json
```

## 🚀 Setup Instructions

### 1. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE taskdb;
```

### 2. Backend Setup

```bash
cd backend
npm install
```

**Important**: Update database credentials in `backend/app.js`:

```javascript
const dbConfig = {
  host: 'localhost',     // Your hostname
  port: 3306,            // Your port
  user: 'root',          // Your username
  password: '',          // Your password
  database: 'taskdb'     // Your database name
};
```

Start the backend server:

```bash
npm start
```

Server runs on `http://localhost:3000`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## ✨ Features

### Core Features
- ✅ Add tasks
- ✅ Mark tasks as complete
- ✅ Delete tasks
- ✅ Toggle between two design modes

### Minimalist Mode
- Clean white background
- Simple typography
- Minimal buttons
- Light color scheme
- Fast and responsive

### Gamified Mode
- Gradient purple background
- **XP System**: +10 XP for adding tasks, +20 XP for completing
- **Streak Counter**: Tracks consecutive actions
- **Animations**: Smooth transitions and hover effects
- **Confetti Effect**: 🎉 Celebration when completing tasks
- Vibrant colors and emojis

## 🎨 Design Rationale

### Problem
The lab presented two contradictory requirements:
1. Minimalist design (light, simple, few elements)
2. Rich/engaging design (dark, animated, gamified)

### Solution
Instead of choosing one over the other, I implemented **both designs in a single app** using:

1. **Toggle Switch**: A button in the header switches between modes
2. **CSS Classes**: `.minimal` and `.gamified` classes control styling
3. **Conditional Rendering**: Gamification elements only appear in gamified mode
4. **Smooth Transitions**: CSS animations provide seamless mode switching

### Why This Works
- **User Choice**: Users pick their preferred experience
- **Same Functionality**: Both modes have identical task management features
- **No Compromise**: Both design philosophies are fully implemented
- **Easy to Use**: Single button click to switch modes

## 🎮 Gamification Elements

1. **XP Points**: Visual reward system for productivity
2. **Streak Counter**: Encourages consistent use
3. **Animations**: Makes interactions feel responsive
4. **Confetti Effect**: Positive reinforcement for task completion
5. **Emoji Icons**: Adds personality without overwhelming

## 📱 Responsive Design

Both modes are mobile-friendly with responsive layouts that adapt to smaller screens.

## 🔌 API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task completion status
- `DELETE /api/tasks/:id` - Delete task

## 🎓 Lab Requirements Met

✅ **Requirement Set 1 (Minimalist)**
- Clean, light design
- Simple UI with minimal text
- Mobile responsive
- Fast loading

✅ **Requirement Set 2 (Gamified)**
- Dark, vibrant color scheme
- Interactive animations
- Variety of buttons and controls
- Gamification elements (XP, streaks, confetti)

✅ **Reconciliation**
- Single app combines both requirements
- Toggle switch for dynamic mode switching
- Both modes fully functional and usable

## 📝 Notes

- Keep the backend simple - just basic CRUD operations
- Database connection is straightforward MySQL
- No complex authentication or fancy features
- Focus is on the design conflict resolution

---

**Made for Web Engineering Lab 12**
