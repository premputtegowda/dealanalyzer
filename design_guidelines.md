# Real Estate Deal Analyzer - Design Guidelines

## Design Approach
**Utility-Focused Design System Approach** using **Material Design principles**
- Prioritizes efficiency and learnability for data-heavy form interactions
- Emphasizes clear visual hierarchy and progressive disclosure
- Focuses on reducing cognitive load during complex deal analysis

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 220 85% 45% (Professional blue)
- Secondary: 220 15% 25% (Dark gray)
- Success: 142 71% 45% (Financial green)
- Background: 0 0% 98% (Off-white)
- Surface: 0 0% 100% (Pure white)

**Dark Mode:**
- Primary: 220 85% 65% (Lighter blue)
- Secondary: 220 15% 75% (Light gray)
- Success: 142 71% 55% (Brighter green)
- Background: 220 15% 8% (Dark blue-gray)
- Surface: 220 15% 12% (Card background)

### Typography
- Primary: Inter (clean, modern, excellent for forms)
- Headings: 600 weight, appropriate scale (text-xl, text-2xl)
- Body: 400 weight, text-base
- Labels: 500 weight, text-sm
- Helper text: 400 weight, text-xs

### Layout System
**Spacing Units:** Tailwind units of 3, 4, 6, and 8
- Form sections: p-6, gap-6
- Input groups: gap-4
- Internal spacing: p-3, m-4
- Component margins: mb-8

### Component Library

**Form Structure:**
- **Section Headers:** Large, bold typography with subtle bottom borders
- **Property Type Selector:** Toggle buttons or radio cards with clear visual states
- **Address Field:** Full-width input with autocomplete styling
- **Unit Management:** 
  - Single family: Clean, contained unit display
  - Multifamily: Expandable cards with add/remove controls
- **Input Fields:** Consistent styling with floating labels
- **Add Unit Button:** Secondary style with plus icon
- **Progress Indicators:** Subtle step indicator at top

**Interactive Elements:**
- **Dynamic Sections:** Smooth height transitions when switching property types
- **Unit Cards:** Subtle shadows, rounded corners, easy-to-scan layout
- **Remove Buttons:** Small, unobtrusive with confirmation patterns
- **Form Validation:** Inline error states with clear messaging

**Navigation:**
- **Sticky Section Navigation:** Side or top navigation for large forms
- **Save Progress:** Auto-save indicators and manual save options

### Visual Hierarchy
- **Primary Focus:** Property type selection drives all other interactions
- **Secondary:** Unit count and configuration
- **Tertiary:** Individual unit details (beds, baths)
- **Clear Section Separation:** Visual breaks between major form sections

**No hero images or marketing elements** - this is a utility-focused application prioritizing form completion efficiency over visual appeal.