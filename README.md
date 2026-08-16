# Personal Finance Manager

A full-stack personal finance management application built with **FastAPI, MySQL, and React**.

## Features

* User registration
* User login
* JWT authentication
* Password hashing with bcrypt
* Protected API endpoints
* Create transactions
* View transactions
* Update transactions
* Delete transactions
* Income and expense tracking
* Transaction filtering
* Financial dashboard
* React frontend
* FastAPI backend
* MySQL database

## Tech Stack

### Backend

* Python
* FastAPI
* SQLAlchemy
* MySQL
* Pydantic
* JWT
* bcrypt
* Uvicorn

### Frontend

* React
* Vite
* JavaScript
* CSS

## Project Structure

```text
personal-finance-manager/
│
├── app/
│   ├── routers/
│   │   ├── auth.py
│   │   ├── transactions.py
│   │   └── dashboard.py
│   │
│   ├── utils/
│   │   └── security.py
│   │
│   ├── database.py
│   ├── dependencies.py
│   ├── main.py
│   ├── models.py
│   └── schemas.py
│
├── frontend/
│   ├── screenshots/
│   │   ├── login.png
│   │   ├── dashboard.png
│   │   └── transactions.png
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── requirements.txt
└── README.md
```

## Screenshots

### Login

![Login Page](frontend/screenshots/login.png)

### Dashboard

![Dashboard](frontend/screenshots/dashboard.png)

### Transactions

![Transactions](frontend/screenshots/transactions.png)

## Backend Setup

### 1. Clone the repository

```bash
git clone https://github.com/Pravesh10229/personal-finance-manager.git
cd personal-finance-manager
```

### 2. Create a virtual environment

Windows PowerShell:

```powershell
python -m venv venv
```

### 3. Activate the virtual environment

```powershell
.\venv\Scripts\Activate.ps1
```

If PowerShell blocks the activation script, run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
```

Then activate again:

```powershell
.\venv\Scripts\Activate.ps1
```

### 4. Install backend dependencies

```powershell
pip install -r requirements.txt
```

### 5. Configure MySQL

Create a MySQL database and configure the application's database connection in the backend according to your local environment.

**Do not commit real database passwords, API keys, or secret keys to GitHub.**

### 6. Start the FastAPI backend

```powershell
python -m uvicorn app.main:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

FastAPI Swagger documentation:

```text
http://127.0.0.1:8000/docs
```

## Frontend Setup

Open a second terminal.

### 1. Go to the frontend directory

```powershell
cd frontend
```

### 2. Install dependencies

```powershell
npm install
```

### 3. Start the development server

```powershell
npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

## Authentication

The application uses:

* JWT access tokens
* bcrypt password hashing
* Protected API endpoints
* Bearer token authentication

After successful login, the frontend stores the access token and uses it when communicating with protected backend endpoints.

## API Endpoints

The main API areas are:

```text
/auth
/transactions
/dashboard
```

### Authentication

```text
POST /auth/register
POST /auth/login
```

### Transactions

```text
GET    /transactions/
POST   /transactions/
PUT    /transactions/{id}
DELETE /transactions/{id}
```

### Dashboard

```text
GET /dashboard/
```

Additional API documentation and available endpoints can be explored through the FastAPI Swagger interface:

```text
http://127.0.0.1:8000/docs
```

## Dashboard

The dashboard provides financial information including:

* Total income
* Total expenses
* Balance
* Transaction count

The dashboard data is associated with the authenticated user.

## Transactions

Users can manage their financial transactions through the application.

Each transaction can contain:

* Title
* Amount
* Transaction type
* Category
* Transaction date

Supported transaction operations include:

* Creating transactions
* Viewing transactions
* Updating transactions
* Deleting transactions
* Filtering transactions

## Security

The project uses password hashing and JWT-based authentication for protected endpoints.

Sensitive configuration should remain outside the Git repository.

For example, use environment variables or local configuration for:

```text
SECRET_KEY
DATABASE_URL
DATABASE_PASSWORD
```

Never commit real credentials or secrets to GitHub.

## Future Improvements

* Monthly financial charts
* Category spending charts
* Budget management
* Recurring transactions
* CSV export
* Improved mobile responsiveness
* Production deployment
* Automated testing
* More advanced financial analytics

## Author

**Pravesh**

GitHub:
https://github.com/Pravesh10229

## License

This project is currently available as a personal portfolio project.
