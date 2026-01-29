# Todo Application Backend

This is the backend for a multi-user todo application with JWT-based authentication, PostgreSQL persistence, and REST API endpoints. The system provides secure user registration/login, todo CRUD operations, and proper data isolation between users.

## Features

- User registration and authentication with JWT tokens
- Todo management (create, read, update, delete)
- Data isolation between users
- Secure password hashing
- RESTful API design

## Tech Stack

- Python 3.12
- FastAPI
- SQLAlchemy 2.0 (async)
- PostgreSQL (Neon)
- Alembic for migrations
- BetterAuth (JWT-based)
- Pydantic v2
- Passlib + bcrypt for password hashing

## Setup

1. Clone the repository
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your specific configuration
   ```
5. Run database migrations:
   ```bash
   alembic upgrade head
   ```
6. Start the development server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get JWT token
- `GET /auth/me` - Get current user info

### Todos
- `GET /todos` - Get all todos for authenticated user
- `POST /todos` - Create a new todo
- `GET /todos/{id}` - Get a specific todo
- `PUT /todos/{id}` - Update a specific todo
- `DELETE /todos/{id}` - Delete a specific todo

## Environment Variables

- `BETTER_AUTH_SECRET` - Secret key for JWT signing
- `BETTER_AUTH_URL` - Frontend URL for auth redirects
- `Neon_db_url` - PostgreSQL connection string

## License

[Specify license here]