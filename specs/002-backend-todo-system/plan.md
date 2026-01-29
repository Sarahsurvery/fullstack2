# Implementation Plan: Backend Todo System

**Branch**: `002-backend-todo-system` | **Date**: 2026-01-21 | **Spec**: [link to spec](./spec.md)
**Input**: Feature specification from `/specs/002-backend-todo-system/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementation of a complete backend system for a multi-user todo application with JWT-based authentication, PostgreSQL persistence, and REST API endpoints. The system will provide secure user registration/login, todo CRUD operations, and proper data isolation between users.

## Technical Context

**Language/Version**: Python 3.12
**Primary Dependencies**: FastAPI, SQLAlchemy 2.0 (async), Alembic, BetterAuth (JWT), Pydantic v2, passlib + bcrypt
**Storage**: PostgreSQL (Neon)
**Testing**: pytest
**Target Platform**: Linux server (deployable to cloud platforms)
**Project Type**: Web application backend
**Performance Goals**: <500ms response time for CRUD operations, support 1000 concurrent users
**Constraints**: JWT token validation, user data isolation, secure password hashing, CORS for localhost:3000
**Scale/Scope**: Multi-user system supporting 10k+ users with individual todo lists

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- ✅ Spec-first development: Following spec from `/specs/002-backend-todo-system/spec.md`
- ✅ Agentic workflow: Following 1-5 step workflow as required
- ✅ No manual coding assumptions: Plan will be deterministic and clear
- ✅ API Constitution: Will implement JWT auth with proper user_id validation
- ✅ Authentication Constitution: Will verify JWT tokens using BETTER_AUTH_SECRET
- ✅ Database Constitution: Will use SQLAlchemy with user_id filtering
- ✅ Project structure: Will follow backend/ structure as per constitution

## Project Structure

### Documentation (this feature)

```text
specs/002-backend-todo-system/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
backend/
├── app/
│   ├── main.py
│   ├── core/
│   │   ├── config.py
│   │   ├── security.py
│   │   └── database.py
│   ├── models/
│   │   ├── user.py
│   │   └── todo.py
│   ├── schemas/
│   │   ├── user.py
│   │   ├── auth.py
│   │   └── todo.py
│   ├── api/
│   │   ├── deps.py
│   │   ├── auth.py
│   │   └── todos.py
│   └── services/
│       ├── auth_service.py
│       └── todo_service.py
├── alembic/
├── .env
├── requirements.txt
└── README.md
```

**Structure Decision**: Selected web application backend structure with FastAPI application following the architecture specified in the original feature description.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |

## PHASE 0 – Project Bootstrap
Goal: Set up the basic project structure and dependencies
1. Create backend directory structure as outlined above
2. Initialize requirements.txt with all necessary dependencies
3. Create .env file with environment variables as specified in spec
4. Set up basic FastAPI application in main.py
5. Create initial configuration in core/config.py

## PHASE 1 – Core Infrastructure
Goal: Establish the foundational components
1. Implement database connection setup in core/database.py
2. Create security utilities in core/security.py (password hashing, JWT handling)
3. Set up Alembic for database migrations
4. Configure CORS middleware for frontend integration
5. Create base Pydantic models in schemas/

## PHASE 2 – Database Layer
Goal: Implement data models and relationships
1. Create User model with email, hashed password, timestamps
2. Create Todo model with title, description, completion status, owner relationship
3. Set up proper SQLAlchemy relationships between User and Todo
4. Create Alembic migration for initial schema
5. Implement async database session handling

## PHASE 3 – Authentication System
Goal: Implement secure user authentication
1. Create auth service with registration logic (email uniqueness, password hashing)
2. Implement login service with credential verification
3. Create JWT token generation and validation
4. Implement logout functionality (client-side handled)
5. Set up auth dependency for protected routes

## PHASE 4 – Todo Domain Logic
Goal: Implement todo management services
1. Create todo service with CRUD operations
2. Implement user data isolation in all operations
3. Add validation for required fields and permissions
4. Implement proper error handling for edge cases
5. Create utility functions for common operations

## PHASE 5 – API Layer
Goal: Expose functionality through REST endpoints
1. Create auth API router with register/login/me endpoints
2. Create todos API router with CRUD endpoints
3. Implement proper request/response validation
4. Add comprehensive error handling
5. Document API endpoints

## PHASE 6 – Security & Middleware
Goal: Ensure all security measures are in place
1. Implement proper authorization checks on all protected endpoints
2. Add rate limiting if needed
3. Add input validation and sanitization
4. Implement proper logging
5. Add security headers

## PHASE 7 – Frontend Integration
Goal: Ensure seamless communication with existing frontend
1. Configure CORS for http://localhost:3000
2. Test API endpoints with frontend-compatible requests
3. Ensure proper JSON response formatting
4. Validate HTTP status codes match frontend expectations
5. Document API contract for frontend team

## PHASE 8 – Validation & Error Handling
Goal: Ensure robust error handling and validation
1. Add comprehensive input validation
2. Implement proper error responses for all edge cases
3. Add validation for JWT expiration
4. Create custom exception handlers
5. Add validation for database constraints

## PHASE 9 – Final Testing & Readiness
Goal: Validate complete system functionality
1. Perform integration testing of all components
2. Test user registration and authentication flow
3. Test todo CRUD operations with proper data isolation
4. Verify security measures (no cross-user data access)
5. Performance testing to meet response time requirements