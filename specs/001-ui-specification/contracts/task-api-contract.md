# API Contract: Todo Application Frontend

**Feature**: UI Specification for Todo Application Frontend
**Created**: 2026-01-16

## Authentication Endpoints

### POST /api/auth/register
Register a new user account

**Request**:
```json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
```

**Response (200)**:
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "name": "string"
  },
  "token": "jwt-string"
}
```

**Response (400)**:
```json
{
  "error": "string"
}
```

### POST /api/auth/login
Authenticate user and return JWT token

**Request**:
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200)**:
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "name": "string"
  },
  "token": "jwt-string"
}
```

**Response (401)**:
```json
{
  "error": "Invalid credentials"
}
```

## Task Management Endpoints

### GET /api/{user_id}/tasks
Retrieve all tasks for a specific user

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Response (200)**:
```json
{
  "tasks": [
    {
      "id": "string",
      "userId": "string",
      "title": "string",
      "description": "string",
      "completed": "boolean",
      "dueDate": "string (ISO date)",
      "priority": "low|medium|high",
      "createdAt": "string (ISO date)",
      "updatedAt": "string (ISO date)"
    }
  ]
}
```

### POST /api/{user_id}/tasks
Create a new task for the user

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Request**:
```json
{
  "title": "string (required)",
  "description": "string (optional)",
  "dueDate": "string (ISO date, optional)",
  "priority": "low|medium|high (default: medium)"
}
```

**Response (201)**:
```json
{
  "task": {
    "id": "string",
    "userId": "string",
    "title": "string",
    "description": "string",
    "completed": false,
    "dueDate": "string (ISO date)",
    "priority": "low|medium|high",
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)"
  }
}
```

### GET /api/{user_id}/tasks/{id}
Retrieve a specific task

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Response (200)**:
```json
{
  "task": {
    "id": "string",
    "userId": "string",
    "title": "string",
    "description": "string",
    "completed": "boolean",
    "dueDate": "string (ISO date)",
    "priority": "low|medium|high",
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)"
  }
}
```

### PUT /api/{user_id}/tasks/{id}
Update an existing task

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Request**:
```json
{
  "title": "string",
  "description": "string",
  "dueDate": "string (ISO date)",
  "priority": "low|medium|high",
  "completed": "boolean"
}
```

**Response (200)**:
```json
{
  "task": {
    "id": "string",
    "userId": "string",
    "title": "string",
    "description": "string",
    "completed": "boolean",
    "dueDate": "string (ISO date)",
    "priority": "low|medium|high",
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)"
  }
}
```

### DELETE /api/{user_id}/tasks/{id}
Delete a specific task

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Response (204)**: No content

### PATCH /api/{user_id}/tasks/{id}/complete
Toggle task completion status

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Request**:
```json
{
  "completed": "boolean"
}
```

**Response (200)**:
```json
{
  "task": {
    "id": "string",
    "userId": "string",
    "title": "string",
    "description": "string",
    "completed": "boolean",
    "dueDate": "string (ISO date)",
    "priority": "low|medium|high",
    "createdAt": "string (ISO date)",
    "updatedAt": "string (ISO date)"
  }
}
```