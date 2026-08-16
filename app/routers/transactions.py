from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import get_current_user
from app import models, schemas


router = APIRouter(
    prefix="/transactions",
    tags=["Transactions"]
)


@router.post("/")
def create_transaction(
    transaction: schemas.TransactionCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    new_transaction = models.Transaction(
        title=transaction.title,
        amount=transaction.amount,
        transaction_type=transaction.transaction_type,
        category=transaction.category,
        transaction_date=transaction.transaction_date,
        user_id=current_user.id
    )

    db.add(new_transaction)
    db.commit()
    db.refresh(new_transaction)

    return new_transaction


@router.get("/")
def get_transactions(
    transaction_type: str | None = Query(
        default=None,
        description="Filter by income or expense"
    ),
    category: str | None = Query(
        default=None,
        description="Filter by category"
    ),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    query = (
        db.query(models.Transaction)
        .filter(
            models.Transaction.user_id == current_user.id
        )
    )

    if transaction_type:
        query = query.filter(
            models.Transaction.transaction_type == transaction_type
        )

    if category:
        query = query.filter(
            models.Transaction.category == category
        )

    transactions = (
        query
        .order_by(
            models.Transaction.transaction_date.desc()
        )
        .all()
    )

    return transactions


@router.put("/{transaction_id}")
def update_transaction(
    transaction_id: int,
    transaction: schemas.TransactionUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    existing_transaction = (
        db.query(models.Transaction)
        .filter(
            models.Transaction.id == transaction_id,
            models.Transaction.user_id == current_user.id
        )
        .first()
    )

    if existing_transaction is None:
        raise HTTPException(
            status_code=404,
            detail="Transaction not found"
        )

    existing_transaction.title = transaction.title
    existing_transaction.amount = transaction.amount
    existing_transaction.transaction_type = transaction.transaction_type
    existing_transaction.category = transaction.category
    existing_transaction.transaction_date = transaction.transaction_date

    db.commit()
    db.refresh(existing_transaction)

    return existing_transaction


@router.delete("/{transaction_id}")
def delete_transaction(
    transaction_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    transaction = (
        db.query(models.Transaction)
        .filter(
            models.Transaction.id == transaction_id,
            models.Transaction.user_id == current_user.id
        )
        .first()
    )

    if transaction is None:
        raise HTTPException(
            status_code=404,
            detail="Transaction not found"
        )

    db.delete(transaction)
    db.commit()

    return {
        "message": "Transaction deleted successfully"
    }