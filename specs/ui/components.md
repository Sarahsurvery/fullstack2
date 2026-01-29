# UI Components Specification

**Feature**: UI Specification for Todo Application Frontend
**Created**: 2026-01-16
**Status**: Draft

## Component Specifications

### AppShell
**Visual Appearance**:
- Full viewport height container
- Fixed top navbar (64px height)
- Main content area below navbar with horizontal padding
- Responsive layout that adapts to screen size
- Background color: Background (#FFFFFF)

**Props**:
- children: ReactNode - The main content to render inside the shell
- showNavbar: boolean - Whether to display the navigation bar (default: true)

**Interaction States**:
- Default: Normal layout with navbar visible
- Mobile: Collapsed sidebar, reduced padding
- Loading: Global loading indicator overlay

**Accessibility Considerations**:
- Semantic HTML structure with main and nav elements
- Proper landmark roles for screen readers
- Keyboard navigation between sections
- Focus management for dynamic content

---

### Navbar
**Visual Appearance**:
- Fixed top position (z-index: 50)
- Height: 64px
- Background: White
- Border-bottom: 1px solid Border (#E5E7EB)
- Horizontal padding: Space 4 (16px)
- Flex layout with logo on left, navigation in center, user menu on right

**Props**:
- brandName: string - The application name/logo text
- navigationItems: Array<{label: string, href: string}> - Navigation links
- userMenuItems: Array<{label: string, onClick: () => void}> - User menu options

**Interaction States**:
- Default: Normal appearance with navigation links
- Hover: Navigation links highlight with Primary Brand color
- Active: Current page link highlighted with Primary Brand color
- Mobile: Hamburger menu icon that expands navigation

**Accessibility Considerations**:
- Proper heading hierarchy with navigation landmarks
- Keyboard navigation support for menu items
- Screen reader announcements for expanded/collapsed menus
- Focus management for dropdown menus

---

### AuthCard
**Visual Appearance**:
- Centered card component
- Width: 100%, max-width: 400px
- Background: White
- Border: 1px solid Border (#E5E7EB)
- Border-radius: 8px
- Box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)
- Padding: Space 6 (24px)
- Margin: 0 auto

**Props**:
- title: string - The main heading for the card
- subtitle?: string - Optional subheading text
- children: ReactNode - Form elements and other content
- footer?: ReactNode - Optional footer content (links, etc.)

**Interaction States**:
- Default: Normal card appearance
- Loading: Disabled state with spinner on primary button
- Error: Visual indication of form errors

**Accessibility Considerations**:
- Proper heading hierarchy (h1/h2 for title)
- Form labels associated with inputs
- Error messages announced by screen readers
- Focus management for form elements

---

### TaskList
**Visual Appearance**:
- Container for task items
- Vertical list layout
- Background: White
- Padding: Space 4 (16px)
- Gap between items: Space 3 (12px)

**Props**:
- tasks: Array<Task> - Array of task objects to display
- onTaskToggle?: (taskId: string) => void - Callback when task completion is toggled
- onTaskEdit?: (taskId: string) => void - Callback when task edit is initiated
- onTaskDelete?: (taskId: string) => void - Callback when task delete is initiated

**Interaction States**:
- Default: List of task items displayed normally
- Loading: Skeleton cards while data loads
- Empty: Special empty state with call-to-action
- Error: Error message with retry option

**Accessibility Considerations**:
- Semantic list structure (ul/li elements)
- Keyboard navigation between tasks
- Screen reader announcements for task status changes
- Focus management for action buttons

---

### TaskItem
**Visual Appearance**:
- Horizontal flex layout
- Background: White
- Border: 1px solid Border (#E5E7EB)
- Border-radius: 6px
- Padding: Space 3 (12px)
- Gap between elements: Space 3 (12px)
- Hover effect: Subtle background change

**Props**:
- task: Task - The task object to display
- onToggleComplete: () => void - Callback when completion toggle is clicked
- onEdit: () => void - Callback when edit button is clicked
- onDelete: () => void - Callback when delete button is clicked

**Interaction States**:
- Default: Normal appearance with all elements visible
- Hover: Subtle background color change
- Completed: Strikethrough on title, faded appearance
- Active: Highlighted when selected

**Accessibility Considerations**:
- Checkbox for completion with proper labeling
- Keyboard shortcuts for actions
- Screen reader announcements for status changes
- Focus management for action buttons

---

### TaskForm
**Visual Appearance**:
- Form layout with vertical stacking
- Gap between form elements: Space 4 (16px)
- Input fields with consistent styling
- Action buttons at bottom with appropriate spacing

**Props**:
- task?: Task - Optional task to pre-fill form (for editing)
- onSubmit: (taskData: TaskFormData) => void - Callback when form is submitted
- onCancel: () => void - Callback when cancel button is clicked
- submitButtonText: string - Text for the submit button

**Interaction States**:
- Default: All form fields visible and enabled
- Loading: Submit button disabled with spinner
- Error: Field-specific error indicators
- Valid: All fields meet validation requirements

**Accessibility Considerations**:
- Proper form labels for all inputs
- Error messages associated with respective fields
- Keyboard navigation between form elements
- Screen reader announcements for validation errors

---

### PrimaryButton
**Visual Appearance**:
- Background: Primary Brand (#3B82F6)
- Text: White (#FFFFFF)
- Border: None
- Padding: Space 3 (12px) vertical, Space 4 (16px) horizontal
- Border-radius: 6px
- Font-weight: 500
- Cursor: pointer
- Transition: background-color 0.2s ease

**Props**:
- children: ReactNode - Button text or icon
- variant?: 'primary' | 'secondary' | 'destructive' - Button style variant
- size?: 'sm' | 'md' | 'lg' - Button size
- disabled?: boolean - Whether button is disabled
- onClick: () => void - Callback when button is clicked
- type?: 'button' | 'submit' | 'reset' - HTML button type

**Interaction States**:
- Default: Normal appearance
- Hover: Background Primary Hover (#2563EB)
- Focus: 2px solid Primary Brand with 2px offset
- Active: Scale to 0.97 with transition
- Disabled: Opacity 0.5, cursor not-allowed

**Accessibility Considerations**:
- Proper role attribute for screen readers
- Focus management with visible focus state
- ARIA attributes for disabled state
- Keyboard activation with Enter and Space keys

---

### InputField
**Visual Appearance**:
- Width: 100%
- Height: 44px
- Background: White
- Border: 1px solid Border (#E5E7EB)
- Border-radius: 6px
- Padding: 0 Space 3 (12px)
- Font-size: Body Regular (14px)
- Transition: border-color 0.2s ease

**Props**:
- label: string - Label text for the input
- id: string - Unique identifier for the input
- value: string - Current value of the input
- onChange: (value: string) => void - Callback when value changes
- type?: 'text' | 'email' | 'password' | 'date' - Input type
- error?: string - Error message to display
- placeholder?: string - Placeholder text

**Interaction States**:
- Default: Normal appearance
- Focus: Border Primary Brand, box-shadow 0 0 0 3px rgba(59, 130, 246, 0.2)
- Error: Border Error (#EF4444), error message displayed
- Disabled: Background Surface, Text Secondary

**Accessibility Considerations**:
- Proper label association with htmlFor attribute
- ARIA-describedby for error messages
- Screen reader announcements for validation
- Keyboard navigation support

---

### StatusBadge
**Visual Appearance**:
- Completed Badge:
  - Background: Success (#10B981)
  - Text: White
  - Border-radius: 20px
  - Padding: Space 1 (4px) Space 3 (12px)
  - Font-size: Body Small (12px)
  - Font-weight: 500

- Pending Badge:
  - Background: Surface (#F9FAFB)
  - Text: Text Secondary (#6B7280)
  - Border: 1px solid Border (#E5E7EB)
  - Border-radius: 20px
  - Padding: Space 1 (4px) Space 3 (12px)
  - Font-size: Body Small (12px)
  - Font-weight: 500

**Props**:
- status: 'completed' | 'pending' - The status to display
- text: string - The text to show in the badge

**Interaction States**:
- Default: Static appearance based on status
- Hover: No special interaction (informational only)

**Accessibility Considerations**:
- Color is not the only indicator of status
- Sufficient contrast for readability
- Screen reader announcement of status

---

### LoadingSkeleton
**Visual Appearance**:
- Animated gray background
- Simulates the shape of content that will load
- Animation: Gradient sweep effect
- Background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)

**Props**:
- type?: 'card' | 'text' | 'avatar' | 'button' - The type of skeleton to show
- className?: string - Additional CSS classes

**Interaction States**:
- Default: Animated loading state
- Loading: Shows until content is loaded

**Accessibility Considerations**:
- Hidden from screen readers (aria-hidden="true")
- Announced as "Loading" to screen readers
- Provides visual feedback during loading

---

### EmptyState
**Visual Appearance**:
- Centered content in container
- Illustration or icon representing emptiness
- Heading and descriptive text
- Call-to-action button
- Padding: Space 8 (32px) vertically

**Props**:
- title: string - The main heading for the empty state
- description: string - Descriptive text explaining the empty state
- actionText?: string - Text for optional call-to-action button
- onActionClick?: () => void - Callback when action button is clicked
- icon?: ReactNode - Optional icon to display

**Interaction States**:
- Default: Static display with optional action button
- Action: Button click triggers callback

**Accessibility Considerations**:
- Proper heading hierarchy
- Clear description of the empty state
- Focus management for action button
- Screen reader announcement of state

---

### ErrorState
**Visual Appearance**:
- Centered content in container
- Error icon
- Heading and descriptive text
- Retry button
- Background: Surface with subtle border
- Padding: Space 6 (24px)

**Props**:
- title: string - The error heading
- description: string - Descriptive text explaining the error
- onRetry?: () => void - Callback when retry button is clicked
- showRetry?: boolean - Whether to show the retry button

**Interaction States**:
- Default: Static display with optional retry button
- Retry: Button click triggers callback

**Accessibility Considerations**:
- Clear error messaging
- Proper heading hierarchy
- Focus management for retry button
- Screen reader announcement of error