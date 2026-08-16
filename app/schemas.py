from datetime import date

from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr

    class Config:
        from_attributes = True


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str


class TransactionCreate(BaseModel):
    title: str
    amount: float
    transaction_type: str
    category: str
    transaction_date: date


class TransactionUpdate(BaseModel):
    title: str
    amount: float
    transaction_type: str
    category: str
    transaction_date: date