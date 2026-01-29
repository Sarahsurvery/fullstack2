// User Entity
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

// Task Entity
export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: Date;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  updatedAt: Date;
}

// Session Entity
export interface Session {
  token: string;
  userId: string;
  expiresAt: Date;
  createdAt: Date;
}

// UI State Models
export interface TaskFormState {
  title: string;
  description?: string;
  dueDate?: Date | null;
  priority: 'low' | 'medium' | 'high';
  errors: { [field: string]: string[] };
  isSubmitting: boolean;
  submitSuccess: boolean;
}

export interface TaskListState {
  tasks: Task[];
  filter: 'all' | 'completed' | 'pending';
  sortBy: 'date' | 'priority' | 'title';
  isLoading: boolean;
  error: string | null;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface RegisterResponse {
  user: User;
  token: string;
}

export interface TaskResponse {
  task: Task;
}

export interface TasksResponse {
  tasks: Task[];
}