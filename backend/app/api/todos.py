from fastapi import APIRouter, Depends
from app.deps import get_current_user
from app.schemas.todo import TodoCreate

router = APIRouter()

@router.get("/")
def get_todos(user=Depends(get_current_user)):
    return []

@router.post("/")
def create_todo(todo: TodoCreate, user=Depends(get_current_user)):
    return {"id": 1, "title": todo.title}

@router.delete("/{todo_id}")
def delete_todo(todo_id: int, user=Depends(get_current_user)):
    return {"msg": "deleted"}
