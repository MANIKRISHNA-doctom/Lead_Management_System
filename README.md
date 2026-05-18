# 🎯 Lead Management System

A full-stack web application to capture, track, and manage sales leads efficiently. Built with a modern JavaScript stack — React on the frontend and Node.js/Express on the backend — with data persisted in MongoDB.

---

## 🔗 Live Demo

| Service  | URL |
|----------|-----|
| 🌐 Frontend | [https://lead-management-system-eta-nine.vercel.app](https://lead-management-system-eta-nine.vercel.app) |
| ⚙️ Backend API | [https://lead-management-system-u2o9.onrender.com](https://lead-management-system-u2o9.onrender.com) |

---

## 🗂️ Project Structure

```
Lead_Management_System/
├── frontend/          # React frontend application
└── backend/           # Node.js/Express REST API
```

---

## ✨ Features

- Add and manage sales leads
- View all leads in a structured list/dashboard
- Update lead status and details
- Delete leads
- RESTful API backend
- Responsive UI

---

## 🛠️ Tech Stack

### Frontend
- **React.js** — UI library
- **JavaScript (ES6+)**
- **CSS** — Styling
- **Vercel** — Hosting

### Backend
- **Node.js** — Runtime
- **Express.js** — Web framework
- **MongoDB** — Database
- **Render** — Hosting

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- MongoDB (local or Atlas)

---

### 1. Clone the Repository

```bash
git clone https://github.com/MANIKRISHNA-doctom/Lead_Management_System.git
cd Lead_Management_System
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm start
```

The API will be running at `http://localhost:5000`.

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend/` directory:

```env
REACT_APP_API_URL=http://localhost:5000
```

> For production, set this to the deployed Render backend URL.

Start the frontend:

```bash
npm start
```

The app will be running at `http://localhost:3000`.

---

## 📡 API Endpoints

| Method | Endpoint        | Description          |
|--------|-----------------|----------------------|
| GET    | `/`             | Health check         |
| GET    | `/api/leads`    | Get all leads        |
| POST   | `/api/leads`    | Create a new lead    |
| PUT    | `/api/leads/:id`| Update a lead        |
| DELETE | `/api/leads/:id`| Delete a lead        |

---

## ☁️ Deployment

### Frontend — Vercel

1. Push your code to GitHub.
2. Import the repository on [Vercel](https://vercel.com).
3. Set the root directory to `frontend/`.
4. Add environment variable `REACT_APP_API_URL` pointing to your Render backend URL.
5. Deploy.

### Backend — Render

1. Import the repository on [Render](https://render.com).
2. Set the root directory to `backend/`.
3. Set the build command to `npm install` and start command to `npm start`.
4. Add environment variables: `PORT`, `MONGO_URI`.
5. Deploy.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -m 'Add your feature'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a Pull Request.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**MANIKRISHNA-doctom**

- GitHub: [@MANIKRISHNA-doctom](https://github.com/MANIKRISHNA-doctom)
