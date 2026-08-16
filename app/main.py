from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import auth, transactions, dashboard


app = FastAPI(
    title="Personal Finance Manager",
    description="An application for managing personal finances",
    version="1.0.0"
)


# Allow the React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Authentication routes
app.include_router(auth.router)

# Transaction routes
app.include_router(transactions.router)

# Dashboard routes
app.include_router(dashboard.router)


@app.get("/")
def home():
    return {
        "message": "Personal Finance Manager API is running!"
    }