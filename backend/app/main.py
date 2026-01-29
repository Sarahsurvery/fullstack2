from fastapi import FastAPI
from app.api import auth, todos

app = FastAPI()

app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(todos.router, prefix="/todos", tags=["Todos"])
