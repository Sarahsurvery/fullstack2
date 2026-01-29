# Data Model: UI Specification for Todo Application Frontend

**Feature**: UI Specification for Todo Application Frontend
**Created**: 2026-01-16

## User Entity
- **Fields**:
  - id: string (unique identifier)
  - email: string (email address, validated format)
  - name: string (user's display name)
  - createdAt: Date (account creation timestamp)
  - updatedAt: Date (last update timestamp)
- **Validation**:
  - Email must match standard email format
  - Name must be 1-50 characters
- **Relationships**:
  - Has many Tasks

## Task Entity
- **Fields**:
  - id: string (unique identifier)
  - userId: string (foreign key to User)
  - title: string (task title, required)
  - description: string (optional task details)
  - completed: boolean (completion status, default: false)
  - dueDate: Date (optional deadline)
  - priority: 'low' | 'medium' | 'high' (priority level, default: 'medium')
  - createdAt: Date (creation timestamp)
  - updatedAt: Date (last update timestamp)
- **Validation**:
  - Title must be 1-100 characters
  - Due date must be in the future if provided
- **State Transitions**:
  - pending → completed (when user marks task as complete)
  - completed → pending (when user unmarks task as complete)

## Session Entity
- **Fields**:
  - token: string (JWT token)
  - userId: string (associated user)
  - expiresAt: Date (expiration timestamp)
  - createdAt: Date (session creation timestamp)
- **Validation**:
  - Token must be valid JWT format
  - ExpiresAt must be in the future
- **State Transitions**:
  - active → expired (when token expires)
  - active → revoked (when user logs out)

## UI State Models

### TaskForm State
- **Fields**:
  - title: string
  - description: string
  - dueDate: Date | null
  - priority: 'low' | 'medium' | 'high'
  - errors: { [field: string]: string[] }
  - isSubmitting: boolean
  - submitSuccess: boolean

### TaskList State
- **Fields**:
  - tasks: Task[]
  - filter: 'all' | 'completed' | 'pending'
  - sortBy: 'date' | 'priority' | 'title'
  - isLoading: boolean
  - error: string | null

### Auth State
- **Fields**:
  - isAuthenticated: boolean
  - user: User | null
  - isLoading: boolean
  - error: string | null