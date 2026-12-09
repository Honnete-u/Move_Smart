# MoveSmart

MoveSmart is a transport and parcel delivery management system. It includes a React web frontend, a Node.js/Express REST API, and a MySQL database.

This guide explains how to set up and run the complete system on a local Windows, macOS, or Linux computer.

## System overview

| Component | Technology | Local address |
|---|---|---|
| Frontend | React, Vite | <http://localhost:5173> |
| Backend API | Node.js, Express | <http://localhost:3000> |
| API documentation | Swagger UI | <http://localhost:3000/api-docs> |
| Health check | Express | <http://localhost:3000/health> |
| Database | MySQL 8 | `localhost:3306` by default |

The frontend development server forwards `/api` and `/health` requests to the backend on port 3000. Run the frontend and backend in separate terminals.

## Requirements

Install these before setup:

- **Git**, to clone the repository.
- **Node.js 18 or newer** and npm. Check with `node --version` and `npm --version`.
- **MySQL Server 8.0 or newer**, started and available on your computer. MySQL Workbench is optional but helpful for running SQL files.

## 1. Get the project

Clone the repository and enter its directory:

```sh
git clone https://github.com/Honnete-u/Move_Smart.git
cd Move_Smart
```

If your team uses a different repository URL, clone that URL instead.

## 2. Create and seed the database

The schema file creates the `movesmart` database and tables. The seed file adds the built-in roles, parcel status transitions, and a development administrator account. Run the schema first, then the seed.

### Option A: MySQL Workbench

1. Open MySQL Workbench and connect to your local MySQL Server.
2. Open and run `MoveSmart.sql` from the project root.
3. Open and run `BACKEND/seed.sql`.

### Option B: MySQL command line

From the project root, run these in **Command Prompt** (Windows) or a terminal that supports input redirection:

```sh
mysql -u root -p < MoveSmart.sql
mysql -u root -p movesmart < BACKEND/seed.sql
```

Enter your MySQL root password when prompted. If you use another MySQL account, replace `root` with that account name. That account needs permission to create the database for the first command and to access `movesmart` for the second.

## 3. Configure and start the backend

Open a terminal in the project root, then:

```sh
cd BACKEND
npm install
```

Create your private environment file from the template:

**Windows Command Prompt:**

```cmd
copy .env.example .env
```

**PowerShell, macOS, or Linux:**

```sh
cp .env.example .env
```

Edit `BACKEND/.env` and set the database values to match your local MySQL installation:

```dotenv
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=movesmart
```

Replace both JWT secret values with long, private random strings. Keep `.env` private; do not commit it or share its contents. The `.env.example` file is a template and should contain placeholders only.

Email delivery for password reset requires valid SMTP settings (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS`). You can leave the example SMTP values unchanged for local use if you do not need email features.

Start the API in this terminal:

```sh
npm run dev
```

Leave it running. Visit <http://localhost:3000/health>; a successful response confirms the API started and connected to MySQL. For a production-style start, use `npm start` instead.

## 4. Install and start the frontend

Open a **second terminal** at the project root:

```sh
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, normally <http://localhost:5173>. Keep both the backend and frontend terminals running while using the system.

To create a production build of the frontend:

```sh
npm run build
```

## 5. Sign in

The seed file creates this local development administrator:

- **Email:** `admin@movesmart.com`
- **Password:** `Admin@1234`

Change this password immediately after first login. Do not use the seeded credentials in a public or production deployment. If you need to recreate the local database, run `MoveSmart.sql` and then `BACKEND/seed.sql` again.

## Useful links

- Frontend: <http://localhost:5173>
- API health: <http://localhost:3000/health>
- Interactive API documentation: <http://localhost:3000/api-docs>
- OpenAPI JSON: <http://localhost:3000/api-docs.json>

## Troubleshooting

### The API exits or cannot connect to MySQL

- Confirm MySQL Server is installed and running.
- Check `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` in `BACKEND/.env`.
- Confirm you ran `MoveSmart.sql` and then `BACKEND/seed.sql` successfully.
- Make sure port 3000 is not already in use. If you change `PORT` in `BACKEND/.env`, update the proxy target in `frontend/vite.config.js` to the same port.

### The frontend loads but API-backed screens fail

- Confirm the backend is running and <http://localhost:3000/health> responds successfully.
- Restart Vite after changing its configuration.
- Check that the backend CORS allowlist includes `http://localhost:5173` if you access the API directly from a browser or use a different frontend URL.

### A port is already in use

Stop the other application using the port, or configure the backend and frontend to use different available ports. Keep the Vite proxy target in `frontend/vite.config.js` aligned with the backend port.

### `npm install` fails

Confirm Node.js 18 or newer is installed, then retry from the correct folder (`BACKEND` for the API, `frontend` for the web app). Each folder has its own `package.json` and dependencies.

## Project folders

```text
Move_Smart/
├── BACKEND/          Express API, database seed, and backend environment template
├── frontend/         React/Vite web application
├── docs/             Project documentation, including the ERD
├── MoveSmart.sql     MySQL schema
└── README.md         Full setup and run guide
```

## Notes

- The API requires the MySQL database to be available when it starts.
- Some frontend screens are connected to live API workflows; other prototype screens are demonstrations. See `frontend/README.md` for frontend-specific details and known limitations.
- The backend README contains the detailed API endpoint reference and security notes.
