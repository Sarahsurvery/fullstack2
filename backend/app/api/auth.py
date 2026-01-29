from fastapi import APIRouter, HTTPException
from app.schemas.user import UserCreate, UserLogin, Token

router = APIRouter()

@router.post("/register")
def register(user: UserCreate):
    return {"msg": "User registered"}

@router.post("/login", response_model=Token)
def login(user: UserLogin):
    return {
        "access_token": "dummy.jwt.token",
        "token_type": "bearer"
    }
