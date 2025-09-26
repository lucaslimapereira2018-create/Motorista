# Design Guidelines: Driver Financial Manager

## Design Approach
**Reference-Based Approach** - Drawing inspiration from **Notion** and **Linear** for clean, organized financial interfaces with excellent data visualization and progress tracking.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Dark Mode: 220 15% 12% (deep blue-gray background)
- Light Mode: 220 10% 98% (soft white background)
- Accent: 142 76% 36% (emerald green for positive financial indicators)
- Warning: 25 95% 53% (orange for alerts and due dates)
- Danger: 0 84% 60% (red for overdue items)

**Progress Bar Colors:**
- Fixed Debts: 217 91% 60% (blue - highest priority)
- Serasa Debts: 271 81% 56% (purple - medium priority) 
- Personal Goals: 142 71% 45% (green - personal achievements)
- Leisure: 45 93% 58% (yellow-orange - lowest priority)

### Typography
**Font System:** Inter via Google Fonts
- Headers: 600 weight, sizes 24px-32px
- Body: 400 weight, 16px base
- Financial Values: 500 weight, prominent sizing
- Labels: 500 weight, 14px, slightly muted

### Layout System
**Spacing Primitives:** Tailwind units 2, 4, 6, 8, 12
- Card padding: p-6
- Section margins: mb-8
- Element spacing: gap-4
- Button padding: px-4 py-2

### Component Library

**Dashboard Cards:**
- Rounded corners (rounded-lg)
- Subtle shadows with colored left borders indicating priority
- Clean typography hierarchy with financial values prominently displayed

**Progress Bars:**
- Height: 8px base, 12px for primary metrics
- Rounded ends with smooth animations
- Color-coded by debt/goal type
- Value labels positioned clearly beside bars

**Navigation:**
- Sidebar on desktop, bottom tabs on mobile
- Icons from Heroicons
- Active states with accent color backgrounds

**Forms:**
- Single-column layout for mobile-first design
- Clear field labels with helper text
- Validation states with appropriate colors
- Large touch targets (minimum 44px)

**Financial Input Fields:**
- Currency symbol prefix
- Number formatting with commas
- Clear visual distinction between income/expenses

**Quick Action Buttons:**
- Primary: Solid accent color backgrounds
- Secondary: Outline style with subtle backgrounds
- Floating action button for quick daily entry

### Data Visualization
**Goal Progress Visualization:**
- Horizontal progress bars with percentage completion
- "Accumulated" vs "Remaining" values clearly labeled
- Visual hierarchy emphasizing most critical debts first

**Daily Target Display:**
- Large, prominent display of today's financial target
- Supporting metrics (km needed, hours required) in smaller text
- Color-coded status indicators (on track/behind/ahead)

### Responsive Design
**Mobile-First Approach:**
- Single-column card layouts
- Large touch targets for financial inputs
- Swipe gestures for quick actions
- Simplified navigation with bottom tab bar

**Desktop Enhancements:**
- Multi-column dashboard layout
- Sidebar navigation
- Hover states for interactive elements
- Keyboard shortcuts for power users

### Visual Hierarchy
**Priority System:**
1. Today's targets and critical alerts (largest, most prominent)
2. Progress bars and debt status (medium prominence)
3. Historical data and settings (smallest, supportive)

**Content Organization:**
- Fixed debts always appear first (highest priority)
- Clear visual separation between debt types
- Personal goals section distinctly styled but lower priority

### Accessibility Features
- High contrast ratios for all text
- Focus indicators for keyboard navigation
- Screen reader friendly progress bar labels
- Dark mode support throughout entire application

This design creates a professional, trustworthy financial management experience that reduces cognitive load while providing clear financial insights for ride-share drivers.