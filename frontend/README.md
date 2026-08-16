# Personal Finance Manager

A full-stack personal finance management application built with FastAPI, MySQL, and React.

## Features

- User registration
- User login
- JWT authentication
- Password hashing
- Protected API endpoints
- Create transactions
- View transactions
- Edit transactions
- Delete transactions
- Income and expense tracking
- Income/expense filtering
- Financial dashboard

## Tech Stack

### Backend

- Python
- FastAPI
- SQLAlchemy
- MySQL
- Pydantic
- JWT
- bcrypt

### Frontend

- React
- Vite
- JavaScript
- CSS

## Project Structure

```text
finance-manager/
├── app/
│   ├── routers/
│   ├── utils/
│   ├── database.py
│   ├── dependencies.py
│   ├── main.py
│   ├── models.py
│   └── schemas.py
├── frontend/
│   └── src/
├── .env.example
├── .gitignore
├── README.md
└── requirements.txt