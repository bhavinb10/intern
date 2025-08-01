# Intern Portal - Full Stack Application

A simple intern dashboard built with Node.js + Express (Backend) and React (Frontend).

## Features

### Frontend
- ✅ Dummy login/signup functionality
- ✅ Dashboard with intern information
- ✅ Referral code display
- ✅ Total donations raised
- ✅ Rewards/unlockables section
- ✅ Leaderboard page

### Backend
- ✅ REST API with dummy data
- ✅ User endpoint (`/api/user`)
- ✅ Leaderboard endpoint (`/api/leaderboard`)

## Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: React
- **HTTP Client**: Axios
- **CORS**: Enabled for cross-origin requests

## Setup Instructions

### Prerequisites
- Node.js installed
- npm package manager

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   node server.js
   ```
   The backend will run on `http://localhost:5000`

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## Usage

1. Open your browser and go to `http://localhost:3000`
2. Click "Login" or "Signup" (both are dummy buttons)
3. View the dashboard with intern information
4. Click "Leaderboard" to see rankings
5. Use "Logout" to return to login page

## API Endpoints

- `GET /api/user` - Returns user data (name, referral code, donations, rewards)
- `GET /api/leaderboard` - Returns leaderboard data

## Project Structure

```
intern-portal/
├── backend/
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.js
    │   └── components/
    │       ├── login.js
    │       ├── signup.js
    │       ├── dashboard.js
    │       └── leaderboard.js
    └── package.json
```

## Customization

To modify the data, edit the dummy objects in `backend/server.js`:
- Change the `user` object for different intern info
- Modify the `leaderboard` array for different rankings
- Add more rewards to the `rewards` array

## Hosting Options

- **Frontend**: Netlify, Vercel, GitHub Pages
- **Backend**: Render, Railway, Cyclic, Firebase Functions

## Screenshots

[Add screenshots of your working application here]

## Live Demo

[Add your live demo link here if hosted] 