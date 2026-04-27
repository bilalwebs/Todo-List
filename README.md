# 📝 To-Do List Web Application

A full-featured, professional-grade to-do list application built with **HTML, CSS, JavaScript** frontend and **Node.js Express** backend. Perfect for task management with persistent data storage.

---

## ✨ Features

### Core Functionality
✅ **Add Tasks** - Create new to-do items with simple input  
✅ **Edit Tasks** - Modify existing task descriptions  
✅ **Delete Tasks** - Remove individual tasks with confirmation  
✅ **Mark Complete** - Check tasks as done with visual feedback  
✅ **Clear Completed** - Bulk delete all completed tasks  
✅ **Task Statistics** - Real-time tracking of total, completed, and remaining tasks  

### Technical Features
✅ **Backend API** - RESTful API with Express.js  
✅ **Persistent Storage** - Tasks saved to JSON file on server  
✅ **CORS Enabled** - Cross-origin requests supported  
✅ **Error Handling** - Comprehensive error management  
✅ **XSS Protection** - HTML escaping to prevent security vulnerabilities  
✅ **Responsive Design** - Works on desktop, tablet, and mobile  
✅ **Beautiful UI** - Modern gradient design with smooth animations  
✅ **Modal Dialog** - Edit interface with focus management  

---

## 📁 Project Structure

```
Todo List/
├── index.html              # Main HTML structure
├── styles.css              # All CSS styling
├── script.js               # Client-side JavaScript
├── server.js               # Express.js backend server
├── package.json            # Node.js dependencies
├── tasks.json              # Task database (auto-generated)
├── .gitignore              # Git configuration
├── start.bat               # Windows startup script
└── README.md               # This file
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Step 1: Navigate to Project Directory
```bash
cd "d:\Arch Technologies intership webdevelopment\Todo List"
```

### Step 2: Install Dependencies
```bash
npm install
```

This installs:
- **express** - Web framework
- **cors** - Cross-origin resource sharing
- **body-parser** - JSON request parsing

### Step 3: Start the Server
**Option A - Windows (Recommended):**
```bash
Double-click start.bat
```

**Option B - Command Line (Any OS):**
```bash
npm start
```

**Option C - Development Mode (Auto-reload on changes):**
```bash
npm run dev
```

### Step 4: Open in Browser
Navigate to: **http://localhost:3000**

The application will load automatically! 🎉

---

## 🛠️ How to Use

### Adding a Task
1. Type your task in the input field
2. Press **Enter** or click the **Add** button
3. Task appears in the list instantly

### Editing a Task
1. Click the **Edit** button on any task
2. Modify the text in the modal dialog
3. Click **Save** or press **Enter**

### Completing a Task
- Click the **checkbox** next to any task
- Completed tasks show with strikethrough and green highlight

### Deleting a Task
1. Click the **Delete** button on a task
2. Confirm the deletion
3. Task is removed from the list

### Clearing Completed Tasks
- Click **Clear Completed Tasks** button
- Confirm to delete all completed items at once

### Viewing Statistics
- **Total Tasks** - All tasks in your list
- **Completed** - Number of finished tasks
- **Remaining** - Number of incomplete tasks

---

## 📡 API Documentation

### Base URL
```
http://localhost:3000/api/tasks
```

### Endpoints

#### 1. Get All Tasks
```
GET /api/tasks
```
**Response:**
```json
[
  {
    "id": 1704067200000,
    "text": "Buy groceries",
    "completed": false,
    "createdAt": "1/1/2024, 12:00:00 PM"
  }
]
```

#### 2. Add a New Task
```
POST /api/tasks
```
**Request Body:**
```json
{
  "text": "Buy groceries"
}
```
**Response:** (201 Created)
```json
{
  "id": 1704067200000,
  "text": "Buy groceries",
  "completed": false,
  "createdAt": "1/1/2024, 12:00:00 PM"
}
```

#### 3. Update a Task
```
PUT /api/tasks/:id
```
**Request Body (Edit Text):**
```json
{
  "text": "Buy organic groceries"
}
```

**Request Body (Toggle Complete):**
```json
{
  "completed": true
}
```

**Response:**
```json
{
  "id": 1704067200000,
  "text": "Buy organic groceries",
  "completed": true,
  "createdAt": "1/1/2024, 12:00:00 PM"
}
```

#### 4. Delete a Single Task
```
DELETE /api/tasks/:id
```
**Response:**
```json
{
  "id": 1704067200000,
  "text": "Buy groceries",
  "completed": false,
  "createdAt": "1/1/2024, 12:00:00 PM"
}
```

#### 5. Clear All Completed Tasks
```
DELETE /api/tasks
```
**Response:**
```json
{
  "message": "3 completed task(s) deleted",
  "deletedCount": 3
}
```

---

## 💾 Data Storage

### Task JSON Structure
Each task is stored with the following properties:

```json
{
  "id": 1704067200000,           // Unique identifier (timestamp)
  "text": "Task description",     // The task text
  "completed": false,             // Boolean status
  "createdAt": "1/1/2024, 12:00:00 PM"  // Creation timestamp
}
```

### Database File
- **Location:** `tasks.json` in project root
- **Format:** JSON array of task objects
- **Auto-created:** Automatically created when server starts
- **Persistent:** Data survives server restarts

### Example tasks.json
```json
[
  {
    "id": 1704067200000,
    "text": "Complete project documentation",
    "completed": true,
    "createdAt": "1/1/2024, 12:00:00 PM"
  },
  {
    "id": 1704067300000,
    "text": "Review code changes",
    "completed": false,
    "createdAt": "1/1/2024, 12:01:40 PM"
  }
]
```

---

## 🎨 Customization

### Change Server Port
Edit `server.js`, line 6:
```javascript
const PORT = process.env.PORT || 3000;  // Change 3000 to your desired port
```

Or set environment variable:
```bash
# Windows
set PORT=3001
npm start

# Mac/Linux
PORT=3001 npm start
```

### Change API URL
Edit `script.js`, line 5:
```javascript
const API_URL = "http://localhost:3000/api/tasks";  // Update if you changed port
```

### Customize Colors
Edit `styles.css`:

**Primary Purple Color:**
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Edit Button (Blue):**
```css
.edit-btn { background: #2196f3; }
```

**Delete Button (Red):**
```css
.delete-btn { background: #f44336; }
```

**Clear Button (Orange):**
```css
.clear-completed-btn { background: #ff9800; }
```

---

## 🔧 Troubleshooting

### Server Won't Start
**Error:** `EADDRINUSE: address already in use :::3000`
```bash
# Solution 1: Use different port
set PORT=3001
npm start

# Solution 2: Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Solution 3: Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9
```

### Cannot Find Module Error
**Error:** `Cannot find module 'express'`
```bash
# Solution: Install dependencies
npm install
```

### Browser Can't Connect to Server
1. Verify server is running (check terminal)
2. Check browser console for errors (F12 → Console)
3. Ensure URL is correct: `http://localhost:3000`
4. Try a different port if 3000 is in use

### Tasks Not Persisting
1. Check if `tasks.json` exists in project root
2. Verify file permissions (should be readable/writable)
3. Check server console for error messages

### Styling Not Applied
1. Clear browser cache (Ctrl+Shift+Delete)
2. Do a hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
3. Check if `styles.css` is in the same directory

### JavaScript Errors in Console
1. Open Developer Tools (F12)
2. Check Console tab for error messages
3. Verify `script.js` path is correct in `index.html`

---

## 🔒 Security Features

- **CORS Protection** - Only allows requests from configured origins
- **Input Validation** - All inputs validated on both client and server
- **XSS Prevention** - HTML characters escaped to prevent injection attacks
- **Error Handling** - Comprehensive try-catch blocks prevent crashes
- **Data Validation** - Empty tasks are rejected
- **Safe JSON Parsing** - Protected against malformed data

---

## 📊 File Sizes

| File | Size | Purpose |
|------|------|---------|
| index.html | ~2.5 KB | Structure |
| styles.css | ~7 KB | Styling |
| script.js | ~6 KB | Client Logic |
| server.js | ~4 KB | Server Logic |

**Total:** ~19.5 KB (very lightweight!)

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "body-parser": "^1.20.2"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

---

## 🎯 Best Practices Implemented

✅ **Separation of Concerns** - HTML, CSS, and JS separated  
✅ **RESTful API Design** - Standard HTTP methods and status codes  
✅ **Error Handling** - Comprehensive error messages and recovery  
✅ **Code Organization** - Logical function grouping and naming  
✅ **Comments** - Clear inline documentation  
✅ **Security** - Input validation and XSS protection  
✅ **Performance** - Efficient DOM manipulation and caching  
✅ **Responsive Design** - Mobile-friendly layout  
✅ **Accessibility** - Semantic HTML and keyboard navigation  
✅ **Version Control** - .gitignore configured properly  

---

## 🚀 Future Enhancements

Possible improvements for future versions:

- [ ] User authentication & login
- [ ] Multiple lists/projects
- [ ] Task priorities and categories
- [ ] Due dates and reminders
- [ ] Task filtering and sorting
- [ ] Dark mode theme
- [ ] Export tasks to CSV/PDF
- [ ] Task sharing with other users
- [ ] Database integration (MongoDB, PostgreSQL)
- [ ] Docker containerization
- [ ] Progressive Web App (PWA) support
- [ ] Real-time sync with WebSockets

---

## 📄 License

This project is open source and available for educational and personal use.

---

## 👨‍💻 Development

### Project Created For
**Arch Technologies Internship - Web Development**

### Technology Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend:** Node.js, Express.js
- **Database:** JSON file storage
- **Deployment:** Local/Server

---

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review error messages in browser console (F12)
3. Check server terminal for backend errors
4. Ensure all dependencies are installed (`npm install`)

---

## 📝 Notes

- The app stores tasks in `tasks.json` which is created automatically
- Tasks persist across server restarts
- No database setup required
- Runs locally on your machine
- Can be deployed to cloud services (Heroku, AWS, Azure, etc.)

---

**Enjoy your To-Do List App! 🎉**

Happy task managing! 📋✨
