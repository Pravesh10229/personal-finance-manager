\# Personal Finance Manager



A full-stack personal finance management application built with \*\*FastAPI, MySQL, and React\*\*.



\## Features



\- User registration

\- User login

\- JWT authentication

\- Password hashing with bcrypt

\- Protected API endpoints

\- Create transactions

\- View transactions

\- Update transactions

\- Delete transactions

\- Income and expense tracking

\- Transaction filtering

\- Financial dashboard

\- React frontend

\- FastAPI backend

\- MySQL database



\## Tech Stack



\### Backend



\- Python

\- FastAPI

\- SQLAlchemy

\- MySQL

\- Pydantic

\- JWT

\- bcrypt

\- Uvicorn



\### Frontend



\- React

\- Vite

\- JavaScript

\- CSS



\## Project Structure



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

