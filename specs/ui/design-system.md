# UI Design System Specification

**Feature**: UI Specification for Todo Application Frontend
**Created**: 2026-01-16
**Status**: Draft

## Color Palette

### Primary Colors
- **Primary Brand**: #3B82F6 (Tailwind's blue-500) - Used for primary buttons, links, and key interactive elements
- **Primary Hover**: #2563EB (Tailwind's blue-600) - Used for hover states of primary elements

### Neutral Colors
- **Background**: #FFFFFF (white) - Main background color
- **Surface**: #F9FAFB (Tailwind's gray-50) - Secondary surfaces and cards
- **Border**: #E5E7EB (Tailwind's gray-200) - Borders and dividers
- **Text Primary**: #1F2937 (Tailwind's gray-800) - Main text content
- **Text Secondary**: #6B7280 (Tailwind's gray-500) - Secondary text and labels
- **Text Disabled**: #9CA3AF (Tailwind's gray-400) - Disabled text elements

### Status Colors
- **Success**: #10B981 (Tailwind's emerald-500) - Success states and positive feedback
- **Warning**: #F59E0B (Tailwind's amber-500) - Warning states and cautionary elements
- **Error**: #EF4444 (Tailwind's red-500) - Error states and destructive actions

### Accessibility Contrast
- All text elements must maintain at least 4.5:1 contrast ratio against their backgrounds
- Large text (18pt+) requires minimum 3:1 contrast ratio
- Interactive elements must have visible focus states with 3:1 contrast ratio

## Typography

### Font Family
- **Primary Font**: Inter (or system font stack as fallback)
- **Font Stack**: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif

### Heading Scale
- **H1**: 36px (2.25rem), font-weight 700 - Page titles and major sections
- **H2**: 30px (1.875rem), font-weight 600 - Major subsections
- **H3**: 24px (1.5rem), font-weight 600 - Subsections and card headers
- **H4**: 20px (1.25rem), font-weight 500 - Minor headings and labels

### Body Text
- **Body Large**: 16px (1rem), font-weight 400 - Main content paragraphs
- **Body Regular**: 14px (0.875rem), font-weight 400 - Standard text content
- **Body Small**: 12px (0.75rem), font-weight 400 - Captions and secondary information

### Font Weights
- **400**: Regular text content
- **500**: Labels and subtle emphasis
- **600**: Headers and important text
- **700**: Strong emphasis and primary headings

## Spacing System

### Base Unit
- **Base Unit**: 4px - All spacing values are multiples of 4px

### Spacing Scale
- **Space 1**: 4px (0.25rem) - Micro spacing, padding inside small elements
- **Space 2**: 8px (0.5rem) - Small padding and margins
- **Space 3**: 12px (0.75rem) - Medium padding and element separation
- **Space 4**: 16px (1rem) - Standard padding and section separation
- **Space 5**: 20px (1.25rem) - Larger spacing for distinct sections
- **Space 6**: 24px (1.5rem) - Generous spacing for major sections
- **Space 8**: 32px (2rem) - Large spacing for page-level sections
- **Space 10**: 40px (2.5rem) - Extra-large spacing for major divisions
- **Space 12**: 48px (3rem) - Maximum spacing for page-level layouts

### Grid Alignment
- Use 12-column grid system for responsive layouts
- Gutters should be 24px (Space 6) on desktop, 16px (Space 4) on mobile
- Content should have maximum width of 1200px with equal side margins

### Section Separation
- Major sections: 40px (Space 10) vertical spacing
- Card sections: 24px (Space 6) vertical spacing
- Form sections: 16px (Space 4) vertical spacing

## UI Elements

### Buttons
- **Primary Button**:
  - Background: Primary Brand (#3B82F6)
  - Text: White (#FFFFFF)
  - Border: None
  - Padding: Space 3 (12px) vertical, Space 4 (16px) horizontal
  - Border-radius: 6px
  - Font-weight: 500
  - Hover: Background Primary Hover (#2563EB)
  - Focus: 2px solid Primary Brand with 2px offset
  - Active: Scale to 0.97 with transition

- **Secondary Button**:
  - Background: Transparent
  - Text: Primary Brand (#3B82F6)
  - Border: 1px solid Primary Brand
  - Padding: Space 3 (12px) vertical, Space 4 (16px) horizontal
  - Border-radius: 6px
  - Font-weight: 500
  - Hover: Background Primary Brand with text white
  - Focus: 2px solid Primary Brand with 2px offset
  - Active: Scale to 0.97 with transition

- **Destructive Button**:
  - Background: Error (#EF4444)
  - Text: White (#FFFFFF)
  - Border: None
  - Padding: Space 3 (12px) vertical, Space 4 (16px) horizontal
  - Border-radius: 6px
  - Font-weight: 500
  - Hover: Darker shade of error color
  - Focus: 2px solid Error color with 2px offset
  - Active: Scale to 0.97 with transition

### Inputs & Forms
- **Input Field**:
  - Height: 44px
  - Background: White
  - Border: 1px solid Border (#E5E7EB)
  - Border-radius: 6px
  - Padding: 0 Space 3 (12px)
  - Focus: Border Primary Brand, box-shadow 0 0 0 3px rgba(59, 130, 246, 0.2)
  - Disabled: Background Surface, Text Secondary

- **Textarea**:
  - Min-height: 120px
  - Background: White
  - Border: 1px solid Border (#E5E7EB)
  - Border-radius: 6px
  - Padding: Space 3 (12px)
  - Focus: Border Primary Brand, box-shadow 0 0 0 3px rgba(59, 130, 246, 0.2)
  - Disabled: Background Surface, Text Secondary

### Cards
- **Standard Card**:
  - Background: White
  - Border: 1px solid Border (#E5E7EB)
  - Border-radius: 8px
  - Box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)
  - Padding: Space 4 (16px)
  - Margin-bottom: Space 4 (16px)

### Modals
- **Modal Overlay**:
  - Background: rgba(0, 0, 0, 0.5)
  - Position: Fixed, covering entire viewport

- **Modal Content**:
  - Background: White
  - Border-radius: 8px
  - Max-width: 90vw
  - Max-height: 90vh
  - Overflow-y: auto
  - Padding: Space 4 (16px)
  - Box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25)

### Badges
- **Completed Badge**:
  - Background: Success (#10B981)
  - Text: White
  - Border-radius: 20px
  - Padding: Space 1 (4px) Space 3 (12px)
  - Font-size: Body Small (12px)
  - Font-weight: 500

- **Pending Badge**:
  - Background: Surface (#F9FAFB)
  - Text: Text Secondary (#6B7280)
  - Border: 1px solid Border (#E5E7EB)
  - Border-radius: 20px
  - Padding: Space 1 (4px) Space 3 (12px)
  - Font-size: Body Small (12px)
  - Font-weight: 500