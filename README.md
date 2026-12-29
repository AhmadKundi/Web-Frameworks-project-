# Appointly — Appointment Booking System

A full-stack Web Frameworks project based on the supplied project idea. It allows customers to register, browse services, request appointments, view their bookings and cancel eligible bookings. Administrators can review requests, approve/reject them, and manage the service list.

## Technologies
- HTML5, CSS3 and browser JavaScript
- Node.js and Express.js
- MongoDB with Mongoose
- JWT authentication and bcrypt password hashing

## Requirements
- Node.js 18 or later and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Setup (Ubuntu / Linux)
1. Extract the project ZIP and open a terminal in the extracted `appointment-booking-system` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your environment file:
   ```bash
   cp .env.example .env
   ```
4. Open `.env` and set a private `JWT_SECRET`. Set `MONGODB_URI` to your local MongoDB URL or MongoDB Atlas connection string. Set an admin email and password for the first administrator account.
5. Start MongoDB if you are using a local database. On Ubuntu, the service is commonly started with:
   ```bash
   sudo systemctl start mongod
   ```
   If your MongoDB installation uses a different service name, start it using the service name configured on your system.
6. Start the application:
   ```bash
   npm start
   ```
7. Open **http://localhost:3000** in your browser.

For development with automatic restart, use `npm run dev`.

## Admin login
The first admin account is created automatically when the server starts, using `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_NAME` in `.env`. Change the example password before running the application. Do not upload your real `.env` file to GitHub.

## Main features
### Customer
- Register and log in
- View available services
- Select an appointment date and hourly time slot
- Submit a booking request with optional notes
- View appointment status (pending, approved, rejected, cancelled)
- Cancel pending or approved bookings

### Administrator
- View all booking requests and customer details
- Approve or reject pending requests
- Add services
- Activate or deactivate services

## API overview
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create customer account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get current account |
| GET | `/api/services` | List active services |
| POST | `/api/appointments` | Request appointment (login required) |
| GET | `/api/appointments/mine` | Customer booking history |
| PATCH | `/api/appointments/:id/cancel` | Cancel own booking |
| GET | `/api/admin/appointments` | Admin: list all bookings |
| PATCH | `/api/admin/appointments/:id/status` | Admin: approve/reject |
| GET | `/api/admin/services` | Admin: list all services |
| POST | `/api/admin/services` | Admin: add service |
| PATCH | `/api/admin/services/:id` | Admin: update service |

Protected API requests use `Authorization: Bearer <token>`.

## Project structure
```text
appointment-booking-system/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── src/
│   ├── middleware/auth.js
│   ├── models/Appointment.js
│   ├── models/Service.js
│   ├── models/User.js
│   └── routes/
│       ├── admin.js
│       ├── appointments.js
│       ├── auth.js
│       └── services.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Notes
- The app uses a single booking slot per date/time for pending or approved requests. This is a student project implementation, not a production scheduling platform.
- The default service records are inserted automatically on the first run.
- Keep `.env` and database credentials private. Use a strong JWT secret and password for any deployed instance.
