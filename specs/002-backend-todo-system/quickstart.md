# Quickstart Guide: Backend Todo System

## Prerequisites
- Python 3.12+
- PostgreSQL (or access to Neon database)
- pip package manager

## Setup Instructions

### 1. Clone and Navigate
```bash
# Navigate to your project directory
cd backend
```

### 2. Install Dependencies
```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Environment Configuration
```bash
# Copy the environment template
cp .env.example .env

# Edit .env with your specific configuration
# Required variables:
# - BETTER_AUTH_SECRET
# - BETTER_AUTH_URL
# - Neon_db_url
```

### 4. Database Setup
```bash
# Run database migrations
alembic upgrade head
```

### 5. Run the Application
```bash
# Start the development server
uvicorn app.main:app --reload --port 8000
```

## API Usage

### Authentication
1. Register a new user: `POST /auth/register`
2. Login to get JWT token: `POST /auth/login`
3. Use token in headers for protected endpoints: `Authorization: Bearer <token>`

### Todo Operations
- Create: `POST /todos` with auth header
- Read all: `GET /todos` with auth header
- Read one: `GET /todos/{id}` with auth header
- Update: `PUT /todos/{id}` with auth header
- Delete: `DELETE /todos/{id}` with auth header

## Testing
```bash
# Run tests
pytest
```