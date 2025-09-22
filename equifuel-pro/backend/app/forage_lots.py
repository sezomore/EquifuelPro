"""
Forage lot management endpoints for precision nutrition analysis.
"""

from typing import List, Optional
from fastapi import HTTPException
from sqlalchemy.orm import Session
from .models import ForageLot
from .schemas import ForageLotCreate, ForageLotResponse


def create_forage_lot(db: Session, forage_lot: ForageLotCreate) -> ForageLot:
    """Create a new forage lot analysis record"""
    db_lot = ForageLot(**forage_lot.dict())
    db.add(db_lot)
    db.commit()
    db.refresh(db_lot)
    return db_lot


def get_forage_lot(db: Session, lot_id: int) -> Optional[ForageLot]:
    """Get a forage lot by ID"""
    return db.query(ForageLot).filter(ForageLot.id == lot_id).first()


def get_forage_lots(db: Session, skip: int = 0, limit: int = 100) -> List[ForageLot]:
    """Get all forage lots with pagination"""
    return db.query(ForageLot).offset(skip).limit(limit).all()


def update_forage_lot(db: Session, lot_id: int, forage_lot: ForageLotCreate) -> Optional[ForageLot]:
    """Update an existing forage lot"""
    db_lot = db.query(ForageLot).filter(ForageLot.id == lot_id).first()
    if not db_lot:
        return None
    
    for field, value in forage_lot.dict(exclude_unset=True).items():
        setattr(db_lot, field, value)
    
    db.commit()
    db.refresh(db_lot)
    return db_lot


def delete_forage_lot(db: Session, lot_id: int) -> bool:
    """Delete a forage lot"""
    db_lot = db.query(ForageLot).filter(ForageLot.id == lot_id).first()
    if not db_lot:
        return False
    
    db.delete(db_lot)
    db.commit()
    return True