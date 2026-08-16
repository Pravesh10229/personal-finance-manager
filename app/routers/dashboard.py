from datetime import date

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.dependencies import get_current_user
from app import models


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/")
def get_dashboard(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    total_income = (
        db.query(
            func.coalesce(
                func.sum(models.Transaction.amount),
                0
            )
        )
        .filter(
            models.Transaction.user_id == current_user.id,
            models.Transaction.transaction_type == "income"
        )
        .scalar()
    )

    total_expense = (
        db.query(
            func.coalesce(
                func.sum(models.Transaction.amount),
                0
            )
        )
        .filter(
            models.Transaction.user_id == current_user.id,
            models.Transaction.transaction_type == "expense"
        )
        .scalar()
    )

    transaction_count = (
        db.query(models.Transaction)
        .filter(
            models.Transaction.user_id == current_user.id
        )
        .count()
    )

    balance = total_income - total_expense

    return {
        "total_income": float(total_income),
        "total_expense": float(total_expense),
        "balance": float(balance),
        "transaction_count": transaction_count
    }


@router.get("/monthly")
def get_monthly_dashboard(
    year: int = Query(
        default=None,
        description="Year, for example 2026"
    ),
    month: int = Query(
        default=None,
        ge=1,
        le=12,
        description="Month from 1 to 12"
    ),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    today = date.today()

    selected_year = year if year is not None else today.year
    selected_month = month if month is not None else today.month

    if selected_month < 1 or selected_month > 12:
        return {
            "detail": "Month must be between 1 and 12"
        }

    start_date = date(
        selected_year,
        selected_month,
        1
    )

    if selected_month == 12:
        end_date = date(
            selected_year + 1,
            1,
            1
        )
    else:
        end_date = date(
            selected_year,
            selected_month + 1,
            1
        )

    total_income = (
        db.query(
            func.coalesce(
                func.sum(models.Transaction.amount),
                0
            )
        )
        .filter(
            models.Transaction.user_id == current_user.id,
            models.Transaction.transaction_type == "income",
            models.Transaction.transaction_date >= start_date,
            models.Transaction.transaction_date < end_date
        )
        .scalar()
    )

    total_expense = (
        db.query(
            func.coalesce(
                func.sum(models.Transaction.amount),
                0
            )
        )
        .filter(
            models.Transaction.user_id == current_user.id,
            models.Transaction.transaction_type == "expense",
            models.Transaction.transaction_date >= start_date,
            models.Transaction.transaction_date < end_date
        )
        .scalar()
    )

    transaction_count = (
        db.query(models.Transaction)
        .filter(
            models.Transaction.user_id == current_user.id,
            models.Transaction.transaction_date >= start_date,
            models.Transaction.transaction_date < end_date
        )
        .count()
    )

    balance = total_income - total_expense

    return {
        "year": selected_year,
        "month": selected_month,
        "total_income": float(total_income),
        "total_expense": float(total_expense),
        "balance": float(balance),
        "transaction_count": transaction_count
    }


@router.get("/categories")
def get_category_summary(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    category_results = (
        db.query(
            models.Transaction.category,
            func.sum(models.Transaction.amount)
        )
        .filter(
            models.Transaction.user_id == current_user.id,
            models.Transaction.transaction_type == "expense"
        )
        .group_by(
            models.Transaction.category
        )
        .order_by(
            func.sum(models.Transaction.amount).desc()
        )
        .all()
    )

    return [
        {
            "category": category,
            "amount": float(amount)
        }
        for category, amount in category_results
    ]