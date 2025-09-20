# TimeTrace PoC Design Guidelines

## Design Approach
**Utility-Focused Design System Approach**: Following Material Design principles for a clean, functional time-tracking interface that prioritizes usability and mobile compatibility.

## Core Design Elements

### A. Color Palette
**Light Mode:**
- Primary: 220 85% 35% (deep blue)
- Background: 0 0% 98% (off-white)
- Surface: 0 0% 100% (white)
- Text: 0 0% 15% (dark gray)

**Dark Mode:**
- Primary: 220 85% 65% (lighter blue)
- Background: 220 15% 8% (dark blue-gray)
- Surface: 220 12% 12% (elevated dark)
- Text: 0 0% 90% (light gray)

### B. Typography
- **Primary Font**: Inter (Google Fonts)
- **Headings**: 600 weight, larger sizes for hierarchy
- **Body Text**: 400 weight for readability
- **Form Labels**: 500 weight for clarity

### C. Layout System
**Tailwind Spacing Units**: Primary units of 2, 4, 6, and 8 for consistent spacing
- Padding: p-4, p-6 for containers
- Margins: m-2, m-4 for element separation
- Heights: h-8, h-12 for form inputs
- Gaps: gap-4, gap-6 for form layouts

### D. Component Library

**Forms & Inputs:**
- Clean input fields with subtle borders and focus states
- Consistent height (h-12) for all form elements
- Rounded corners (rounded-md) for modern appearance
- Clear validation states with color coding

**Navigation:**
- Simple header with app title and navigation links
- Minimal footer with essential links only
- Mobile-first responsive navigation

**Data Display:**
- Card-based event listings with clear hierarchy
- Time stamps prominently displayed
- Tag system with subtle background colors
- Clean table layout for structured data

**Buttons:**
- Primary buttons using brand colors
- Secondary outline buttons for less important actions
- Consistent padding and rounded corners

### E. Key Design Principles

1. **Mobile-First**: Responsive design starting with mobile viewport
2. **Information Hierarchy**: Clear visual hierarchy for time data and metadata
3. **Minimal Friction**: Streamlined form design for quick event entry
4. **Data Clarity**: Easy scanning of event lists and time ranges
5. **Accessibility**: High contrast ratios and keyboard navigation support

### F. Page-Specific Layouts

**Event Entry Form:**
- Single column layout for mobile compatibility
- Grouped related fields (time inputs together)
- Clear visual separation between sections
- Prominent submit button

**Event Listing:**
- Card-based layout with consistent spacing
- Time information as primary visual element
- Secondary metadata (tags, source) as subtle additions
- Clean pagination or "load more" pattern

**Feed Pages:**
- Simple, clean presentation of JSON/ICS links
- Clear instructions for calendar import
- Minimal styling to focus on functionality

This design approach ensures TimeTrace PoC maintains professional appearance while prioritizing the core functionality of quick event logging and data export.