# UI Pages Specification

**Feature**: UI Specification for Todo Application Frontend
**Created**: 2026-01-16
**Status**: Draft

## Page Specifications

### 1. /login

**Purpose**: Allow registered users to securely log into their accounts

**Visual Hierarchy**:
- H1: "Welcome Back" (H2 size)
- Subheading: "Sign in to your account" (Body Large)
- Form with email and password fields
- Primary login button
- Link to registration page
- Forgot password link

**Layout Structure**:
- Centered card (max-width 400px) on a neutral background
- AuthCard component containing the form
- Social login options (if applicable) below the form
- Footer with privacy and terms links

**Primary User Actions**:
- Enter email and password
- Click "Sign In" button
- Navigate to registration if not an existing user
- Reset password if forgotten

**Empty / Loading / Error States**:
- Loading: Spinner on the login button during authentication
- Error: Banner at top of form with error message, field-specific errors below respective fields
- Success redirect: Automatically to /dashboard after successful authentication

**Mobile vs Desktop Behavior**:
- Mobile: Full-width card with reduced horizontal padding
- Desktop: Centered card with standard padding
- Both: Single-column layout with full-width form elements

### 2. /register

**Purpose**: Allow new users to create accounts in the system

**Visual Hierarchy**:
- H1: "Create Account" (H2 size)
- Subheading: "Set up your account to get started" (Body Large)
- Form with name, email, and password fields
- Primary register button
- Link to login page for existing users

**Layout Structure**:
- Centered card (max-width 400px) on a neutral background
- AuthCard component containing the form
- Password strength indicator
- Terms and conditions agreement checkbox
- Footer with privacy and terms links

**Primary User Actions**:
- Enter name, email, and password
- Confirm password
- Agree to terms and conditions
- Click "Create Account" button
- Navigate to login if already have an account

**Empty / Loading / Error States**:
- Loading: Spinner on the register button during account creation
- Error: Banner at top of form with error message, field-specific errors below respective fields
- Success redirect: Automatically to /dashboard after successful registration

**Mobile vs Desktop Behavior**:
- Mobile: Full-width card with reduced horizontal padding
- Desktop: Centered card with standard padding
- Both: Single-column layout with full-width form elements

### 3. /dashboard (task list)

**Purpose**: Display user's tasks with ability to filter, sort, and manage

**Visual Hierarchy**:
- H1: "Dashboard" (H2 size)
- Summary statistics (total tasks, completed, pending)
- Search/filter controls
- TaskList component showing all tasks
- "Add New Task" floating action button

**Layout Structure**:
- AppShell with Navbar at top
- Main content area with sidebar (if applicable) and task list
- TaskList component with TaskItem components
- Floating action button for adding new tasks
- Pagination controls if more than 20 tasks

**Primary User Actions**:
- View all tasks
- Filter tasks by status (all, completed, pending)
- Sort tasks by date, priority, or title
- Mark tasks as complete/incomplete
- Edit existing tasks
- Delete tasks
- Add new tasks

**Empty / Loading / Error States**:
- Loading: Skeleton cards showing while tasks load
- Empty: Friendly message with illustration encouraging user to add first task
- Error: Error message with retry button
- Success: Toast notification for task operations

**Mobile vs Desktop Behavior**:
- Mobile: Bottom navigation bar, stacked layout, swipe gestures for actions
- Desktop: Left sidebar navigation, grid/list toggle, hover actions

### 4. /tasks/new

**Purpose**: Allow users to create new tasks with all relevant details

**Visual Hierarchy**:
- H1: "Create New Task" (H2 size)
- Form with title, description, due date, priority, and category fields
- Primary "Save Task" button
- Secondary "Cancel" button

**Layout Structure**:
- AppShell with Navbar at top
- Centered form card (max-width 600px)
- TaskForm component with all necessary fields
- Action buttons at bottom of form

**Primary User Actions**:
- Enter task title (required)
- Add task description (optional)
- Set due date (optional)
- Select priority level (low, medium, high)
- Save the task
- Cancel and return to dashboard

**Empty / Loading / Error States**:
- Loading: Spinner on the save button during task creation
- Error: Field-specific errors below respective fields
- Success redirect: Automatically back to /dashboard with success toast

**Mobile vs Desktop Behavior**:
- Mobile: Full-width form with reduced horizontal padding
- Desktop: Centered form with standard padding
- Both: Single-column layout with full-width form elements

### 5. /tasks/[id]/edit

**Purpose**: Allow users to modify existing task details

**Visual Hierarchy**:
- H1: "Edit Task" (H2 size)
- Form pre-filled with existing task details
- Primary "Update Task" button
- Secondary "Delete Task" button
- Secondary "Cancel" button

**Layout Structure**:
- AppShell with Navbar at top
- Centered form card (max-width 600px)
- TaskForm component pre-populated with task data
- Action buttons at bottom of form

**Primary User Actions**:
- Modify task title
- Update task description
- Change due date
- Adjust priority level
- Update the task
- Delete the task
- Cancel and return to dashboard

**Empty / Loading / Error States**:
- Loading: Spinner on the update button during task update
- Error: Field-specific errors below respective fields
- Success redirect: Automatically back to /dashboard with success toast
- Initial loading: Skeleton while task data loads

**Mobile vs Desktop Behavior**:
- Mobile: Full-width form with reduced horizontal padding
- Desktop: Centered form with standard padding
- Both: Single-column layout with full-width form elements

### 6. Global Layout (navbar + content area)

**Purpose**: Provide consistent navigation and structure across all pages

**Visual Hierarchy**:
- Navbar at top with logo/branding on left
- Navigation links in center (Dashboard, Profile, Settings)
- User profile dropdown on right
- Main content area below navbar

**Layout Structure**:
- Fixed top navbar (height 64px)
- Main content area with horizontal padding
- Responsive design that adapts to screen size
- Consistent spacing and typography throughout

**Primary User Actions**:
- Navigate between pages using navbar links
- Access user profile and settings
- Log out of the application
- Access help or support

**Empty / Loading / Error States**:
- Loading: Global loading spinner for page transitions
- Error: Global error banner for system-wide issues
- Offline: Offline indicator in navbar

**Mobile vs Desktop Behavior**:
- Mobile: Collapsible hamburger menu, reduced padding
- Desktop: Expanded navigation, standard padding
- Both: Consistent branding and user controls