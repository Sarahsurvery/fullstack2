from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import delete, update
from app.models.todo import Todo
from app.schemas.todo import TodoCreate, TodoUpdate
from typing import List, Optional


async def get_todos(db: AsyncSession, owner_id: str, skip: int = 0, limit: int = 100):
    """Get todos for a specific user."""
    result = await db.execute(
        select(Todo).filter(Todo.owner_id == owner_id).offset(skip).limit(limit)
    )
    return result.scalars().all()


async def get_todo(db: AsyncSession, todo_id: str, owner_id: str):
    """Get a specific todo by ID for a specific user."""
    result = await db.execute(
        select(Todo).filter(Todo.id == todo_id, Todo.owner_id == owner_id)
    )
    return result.scalar_one_or_none()


async def create_todo(db: AsyncSession, todo: TodoCreate, owner_id: str):
    """Create a new todo for a specific user."""
    db_todo = Todo(**todo.dict(), owner_id=owner_id)
    db.add(db_todo)
    await db.commit()
    await db.refresh(db_todo)
    return db_todo


async def update_todo(db: AsyncSession, todo_id: str, todo_update: TodoUpdate, owner_id: str):
    """Update a specific todo for a specific user."""
    stmt = (
        update(Todo)
        .where(Todo.id == todo_id, Todo.owner_id == owner_id)
        .values(**todo_update.dict(exclude_unset=True))
    )
    result = await db.execute(stmt)
    
    if result.rowcount == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found or not owned by user"
        )
    
    await db.commit()
    
    # Return the updated todo
    updated_todo = await get_todo(db, todo_id, owner_id)
    return updated_todo


async def delete_todo(db: AsyncSession, todo_id: str, owner_id: str):
    """Delete a specific todo for a specific user."""
    stmt = delete(Todo).where(Todo.id == todo_id, Todo.owner_id == owner_id)
    result = await db.execute(stmt)
    
    if result.rowcount == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found or not owned by user"
        )
    
    await db.commit()
    return True