#  Collab Notes

A real-time collaborative text editor built with Node.js, Socket.io, and MongoDB.
Multiple users can edit the same document simultaneously with automatic saving and persistent storage.

---

##  Features

*  Real-time multi-user editing
*  Room-based document isolation
*  Automatic document saving
*  MongoDB persistence
*  Shareable document links
*  Production-ready deployment setup
*  Clean SaaS-style UI

---

## 🛠 Tech Stack

**Frontend**

* HTML
* CSS
* Quill.js

**Backend**

* Node.js
* Express.js
* Socket.io
* MongoDB
* Mongoose

---

##  Project Structure

```
collab-notes/
│
├── server/
│   ├── models/
│   │   └── Document.js
│   ├── server.js
│   └── .env
│
├── client/
│   ├── editor.html
│   ├── script.js
│   └── style.css
│
├── .gitignore
└── README.md
```

---

##  Installation & Setup (Local Development)

### 1️. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/collab-notes.git
cd collab-notes
```

### 2️. Install backend dependencies

```bash
cd server
npm install
```

### 3️. Create `.env` file inside `server/`

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 4️. Start the server

```bash
node server.js
```

### 5️. Open in browser

```
http://localhost:5000/editor.html?doc=room1
```

You can open the same link in multiple browsers to test real-time collaboration.

---

##  Deployment

This project is configured for cloud deployment.

Recommended stack:

* Backend hosting: Render
* Database: MongoDB Atlas

Make sure to:

* Set `MONGO_URI` as an environment variable
* Use `process.env.PORT`
* Avoid hardcoding localhost URLs

---

##  How It Works

1. User joins a document room via URL.
2. Server checks MongoDB for the document.
3. If it doesn’t exist, it creates one.
4. Edits are broadcast in real-time using Socket.io.
5. Changes are periodically saved to MongoDB.

---

##  Future Improvements

*  Active user indicator
*  Authentication system
*  Document title editing
*  Dashboard for document management
*  Version history
*  Cursor tracking

---

##  Author

Built by **Osiris Shanks**

Software Developer | Freelancer | Exploring The Technology

---

##  License

This project is open-source and available under the MIT License.
