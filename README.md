# Event Dashboard

A React-based event dashboard application with Firebase integration.

## Project Structure

```
event-dashboard/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── EventCard.jsx
│   │   ├── SearchBar.jsx
│   │   └── LoadingSkeleton.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── firebase/
│   │   └── firebase.js
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── .env
├── package.json
└── README.md
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure Firebase credentials in `.env`

3. Start development server:
   ```bash
   npm run dev
   ```

## Features

- Event dashboard with search functionality
- Authentication context setup
- Local storage custom hook
- Firebase integration
- Loading skeleton component
