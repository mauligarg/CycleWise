# 🌸 CycleWise

**CycleWise** is a full-stack menstrual health and cycle tracking application designed to help users track their period cycles, monitor daily symptoms and moods, predict upcoming cycle phases, and view insightful analytics.

---

## ✨ Features

- **Period & Cycle Tracking**: Log period start/end dates, view predicted cycle lengths, estimated fertile windows, and ovulation days.
- **Daily Symptom & Mood Logger**: Track daily flow intensity, symptoms (cramps, fatigue, bloating, etc.), moods, and personal notes.
- **Interactive Calendar View**: Visual breakdown of past, current, and predicted cycle phases with color-coded calendar indicators.
- **Dashboard & Analytics**: Overview of current cycle status, days until next period, and health summaries.
- **Cycle History**: Access historical logs of previous cycles to observe patterns over time.
- **User Profile Management**: Customize average cycle length, period duration, and personal health preferences.
- **Health Check & DB Status**: Built-in API health monitoring endpoint.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Routing**: [React Router DOM v6](https://reactrouter.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Styling**: Modern CSS variables & glassmorphism UI components

### **Backend**
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js v5](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose v9](https://mongoosejs.com/)
- **Environment Handling**: [Dotenv](https://github.com/motdotla/dotenv)
- **Middleware**: [CORS](https://github.com/expressjs/cors)

---

## 📁 Repository Structure

```
CycleWise/
├── backend/
│   ├── config/          # Database configuration (db.js)
│   ├── models/          # Mongoose database models
│   ├── routes/          # Express API route handlers
│   ├── index.js         # Backend server entry point
│   ├── package.json     # Backend dependencies & scripts
│   └── .env.example     # Backend environment template
├── frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── components/  # Modular UI components & trackers
│   │   ├── pages/       # Application views (Dashboard, Calendar, History, etc.)
│   │   ├── services/    # API integration services
│   │   ├── styles/      # CSS design tokens & global styles
│   │   ├── App.jsx      # React router & root component
│   │   └── main.jsx     # Vite client entry point
│   ├── package.json     # Frontend dependencies & scripts
│   └── vite.config.js   # Vite build configuration
├── .gitignore           # Git ignore rules
└── README.md            # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v18.x or higher)
- [npm](https://www.npmjs.com/) (comes bundled with Node.js)
- [MongoDB](https://www.mongodb.com/) (Local database or MongoDB Atlas connection)

---

### 1. Backend Setup

1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create your `.env` file:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   *Update your `.env` file with your environment variables:*
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/cyclewise
   ```

4. Start the backend server in development mode:
   ```bash
   npm run dev
   ```
   The backend API will start on `http://127.0.0.1:5000`.

---

### 2. Frontend Setup

1. Open a second terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend application will run locally at `http://localhost:5173`.

---

## 📡 API Endpoints Summary

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/health` | Backend server & MongoDB status health check |
| **POST** | `/api/auth/*` | User authentication (Register / Login) |
| **GET / POST** | `/api/periods` | Retrieve cycle history and log new period entries |
| **GET / POST** | `/api/daily-logs` | Fetch & save daily health logs (symptoms, mood, flow) |
| **GET / PUT** | `/api/profile` | Manage user profile and cycle configuration |
| **POST** | `/api/seed` | Seed initial sample data for development |

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Default |
| :--- | :--- | :--- |
| `PORT` | Port number for the Express server | `5000` |
| `MONGODB_URI` | Connection URI string for MongoDB database | `mongodb://127.0.0.1:27017/cyclewise` |

### Frontend (`frontend/.env`)

| Variable | Description | Default |
| :--- | :--- | :--- |
| `VITE_API_URL` | Production Backend API URL (e.g. `https://cyclewise-backend.onrender.com`) | `''` (falls back to `/api`) |

---

## 🌐 Production Deployment

### 1. Deploy Backend on [Render](https://render.com)
1. Create a new **Web Service** on Render and connect your GitHub repository `mauligarg/CycleWise`.
2. Configure settings:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
3. Add Environment Variable:
   - `MONGODB_URI`: Your MongoDB Atlas URI.
4. Deploy and copy your backend service URL (e.g. `https://cyclewise-backend.onrender.com`).

### 2. Deploy Frontend on [Vercel](https://vercel.com)
1. Import `mauligarg/CycleWise` into Vercel.
2. Configure settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
3. Add Environment Variable:
   - `VITE_API_URL`: Set to your Render backend URL (e.g. `https://cyclewise-backend.onrender.com`).
4. Click **Deploy**.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

