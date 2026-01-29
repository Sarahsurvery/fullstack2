# Data Model: Backend Todo System

## User Entity
- **Fields**:
  - id: UUID (primary key)
  - email: String (unique, required)
  - hashed_password: String (required)
  - created_at: DateTime (required, default: now)
  - updated_at: DateTime (required, default: now, auto-update)

- **Validation Rules**:
  - Email must be unique across all users
  - Email must be a valid email format
  - Password must be hashed before storage
  - Created_at is set on creation only
  - Updated_at is updated on any modification

- **Relationships**:
  - One-to-many: User (1) -> Todo (Many) via user_id foreign key

## Todo Entity
- **Fields**:
  - id: UUID (primary key)
  - title: String (required)
  - description: String (optional)
  - completed: Boolean (required, default: False)
  - created_at: DateTime (required, default: now)
  - updated_at: DateTime (required, default: now, auto-update)
  - owner_id: UUID (foreign key to User.id, required)

- **Validation Rules**:
  - Title is required and must not be empty
  - Owner_id must reference an existing User
  - Completed defaults to False
  - Created_at is set on creation only
  - Updated_at is updated on any modification

- **Relationships**:
  - Many-to-one: Todo (Many) -> User (1) via owner_id foreign key

## State Transitions
- **Todo Completion**: Todo entity transitions from {completed: false} to {completed: true} when marked as completed
- **Todo Editing**: Todo entity updated_at field updates whenever title, description, or completion status changes