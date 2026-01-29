# State & Rendering Strategy Specification

**Feature**: UI Specification for Todo Application Frontend
**Created**: 2026-01-16
**Status**: Draft

## Component Classification

### Server Components
**AppShell, Navbar**: 
- **Rationale**: These components require user authentication data that should be verified server-side for security.
- **Data Requirements**: User session information, navigation permissions
- **Rendering Strategy**: Rendered on the server with user context to prevent flash of unauthenticated content

**AuthCard**:
- **Rationale**: While this component appears on client-accessible pages, it benefits from server-rendered initial state for SEO and performance.
- **Data Requirements**: Minimal static data, mostly presentational
- **Rendering Strategy**: Server-rendered for initial load, hydrated on client

### Client Components
**TaskList, TaskItem, TaskForm**:
- **Rationale**: These components require frequent user interactions and real-time updates that are best handled on the client.
- **Data Requirements**: Dynamic task data that changes with user interactions
- **Rendering Strategy**: Client-rendered with data fetched via API calls

**StatusBadge, LoadingSkeleton, EmptyState, ErrorState**:
- **Rationale**: These are presentational components that respond to state changes from parent components.
- **Data Requirements**: Props-driven, minimal internal state
- **Rendering Strategy**: Client-rendered as part of larger interactive components

**PrimaryButton, InputField**:
- **Rationale**: Interactive UI elements that need to respond immediately to user input.
- **Data Requirements**: Event handlers and state from parent components
- **Rendering Strategy**: Client-rendered as part of forms and interactive elements

## Data Fetching Strategy

### Initial Page Load
- **Server-Side Fetching**: For authenticated routes, fetch essential user data server-side to prevent flash of content
- **Client-Side Fetching**: For non-critical data, fetch on the client after initial render
- **Caching Strategy**: Implement stale-while-revalidate caching for frequently accessed data

### Task Data Operations
- **GET Requests**: Fetch task lists with server-side authentication verification
- **POST/PUT/DELETE Requests**: Mutate data via client-side API calls with proper error handling
- **Optimistic Updates**: Update UI immediately for better UX, with rollback on failure
- **Revalidation**: Use Next.js SWR or React Query for automatic data synchronization

### Authentication Data
- **Initial Load**: Server-side verification of JWT token to establish authentication
- **Session Management**: Client-side token refresh and validation
- **Profile Data**: Server-side rendering of user profile information

## UI Revalidation After Mutations

### Task Creation
1. **Optimistic Update**: Add task to UI immediately with temporary ID
2. **API Call**: Send POST request to create task on server
3. **Success**: Update UI with server-generated ID and any additional data
4. **Failure**: Remove optimistic task and show error message
5. **Revalidation**: Trigger revalidation of task list if needed

### Task Update
1. **Optimistic Update**: Update task in UI immediately
2. **API Call**: Send PUT request to update task on server
3. **Success**: UI remains as is (already updated optimistically)
4. **Failure**: Rollback to previous state and show error message
5. **Revalidation**: Trigger revalidation if server state differs

### Task Deletion
1. **Confirmation**: Show confirmation dialog before proceeding
2. **Optimistic Update**: Remove task from UI immediately
3. **API Call**: Send DELETE request to remove task on server
4. **Success**: UI remains as is (already updated optimistically)
5. **Failure**: Restore task to UI and show error message
6. **Revalidation**: Trigger revalidation if needed

### Task Completion Toggle
1. **Instant Feedback**: Toggle completion state in UI immediately
2. **API Call**: Send PATCH request to update completion status
3. **Success**: UI remains as is (already updated)
4. **Failure**: Revert toggle and show error message
5. **Revalidation**: No revalidation needed as state is synchronized

## State Management Approach

### Global State
- **Authentication State**: Managed at the app level using React Context or Zustand
- **User Profile**: Cached after initial server fetch
- **UI State**: Theme, notifications, loading states

### Local Component State
- **Form Data**: Managed within individual form components
- **Interactive Elements**: Hover, focus, and selection states
- **Temporary UI States**: Modal open/close, dropdown visibility

### Server State vs Client State
- **Server State**: User data, task data, permissions - authoritative source
- **Client State**: UI preferences, temporary form data, loading indicators
- **Synchronization**: Client state should reflect server state with optimistic updates

## Error Boundaries and Fallbacks

### Component-Level Error Handling
- **TaskList**: Show error state component if data fetching fails
- **TaskForm**: Show validation errors and submission errors
- **Auth Components**: Redirect to appropriate error pages

### Network Error Handling
- **Offline Detection**: Show offline indicator and queue operations
- **Retry Logic**: Automatic retry with exponential backoff
- **Fallback Content**: Show cached data when network requests fail

## Performance Optimization

### Code Splitting
- **Route-Based**: Split code by page routes
- **Component-Based**: Lazy load heavy components like modals
- **Library-Based**: Separate heavy libraries from core bundle

### Image and Asset Optimization
- **Next.js Image**: Use Next.js Image component for optimization
- **Lazy Loading**: Implement lazy loading for off-screen content
- **Format Selection**: Serve modern formats (WebP, AVIF) when supported

### Caching Strategy
- **HTTP Caching**: Proper cache headers for static assets
- **CDN**: Deploy to CDN for global distribution
- **Browser Caching**: Leverage browser caching for repeated visits