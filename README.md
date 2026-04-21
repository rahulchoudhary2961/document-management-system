# Document Management System

This project now includes a portfolio-friendly demo mode so it can run without the original private database.

## Demo Credentials

- Admin: `admin@demo.local` / `DemoAdmin123`
- User: `user@demo.local` / `DemoUser123`

## Run Locally

### Backend

```powershell
cd backend
npm install
node app.js
```

The backend runs on `http://localhost:5000`.

### Frontend

```powershell
cd frontend
npm install
npm start
```

The frontend runs on `http://localhost:3000`.

## Notes

- Frontend API calls now use relative paths, so local development works through the React proxy and deployment works behind the same origin.
- Demo mode is enabled in `backend/.env`.
- For production, replace demo mode with a real database and set your own environment variables.
