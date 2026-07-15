# HackZen'26

Official hackathon website organized by the Department of Artificial Intelligence and Data Science (AIDS).

## Tech Stack

**Frontend:** React + Vite + Framer Motion  
**Backend:** Express.js + MongoDB + Mongoose  
**Storage:** Excel (.xlsx) backup + MongoDB

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env   # configure MongoDB URI
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`  
Backend runs on `http://localhost:5000`

## Features

- Multi-step registration form
- File upload (PDF, PPT, DOCX)
- Excel backup of all registrations
- Animated landing page
- Responsive design

## Project Structure

```
HackZen26/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── ProblemCard.jsx
│   │   │   ├── Problems.jsx
│   │   │   ├── RulesTerminal.jsx
│   │   │   ├── Workflow.jsx
│   │   │   ├── Coordinators.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── Registration/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   └── services/api.js
│   └── package.json
├── backend/
│   ├── uploads/
│   ├── data/
│   ├── routes/
│   ├── controllers/
│   ├── utils/excel.js
│   ├── app.js
│   └── package.json
└── README.md
```

## Team

Built with ❤️ by **ZenXora**
