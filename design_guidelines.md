# Support Academy AI Masterclass - Design Guidelines

## Design Approach: Educational Excellence System
**Selected Framework:** Hybrid approach inspired by modern learning platforms (Coursera, Khan Academy) + productivity tools (Notion, Linear) for clean, focused learning experience.

**Core Principle:** Create a distraction-free educational environment that prioritizes content clarity and learning progression while maintaining visual appeal.

---

## Color Palette

### Light Mode
- **Primary:** 245 60% 45% (Deep blue - trust and professionalism)
- **Secondary:** 245 40% 35% (Darker blue for hierarchy)
- **Accent:** 165 70% 45% (Teal - progress indicators, CTAs)
- **Background:** 0 0% 98% (Near white)
- **Surface:** 0 0% 100% (Pure white cards)
- **Text Primary:** 220 15% 20% (Dark slate)
- **Text Secondary:** 220 10% 45% (Medium gray)

### Dark Mode
- **Primary:** 245 60% 60% (Lighter blue)
- **Secondary:** 245 50% 70% (Accent blue)
- **Accent:** 165 60% 55% (Teal adjusted)
- **Background:** 220 18% 12% (Deep slate)
- **Surface:** 220 15% 16% (Elevated slate)
- **Text Primary:** 0 0% 95% (Near white)
- **Text Secondary:** 220 10% 65% (Light gray)

---

## Typography

**Font Stack:** 
- Headings: 'Inter' (600, 700 weights) - Clean, modern, readable
- Body: 'Inter' (400, 500 weights)
- Code/Technical: 'JetBrains Mono' (for code snippets if needed)

**Scale:**
- H1: text-4xl md:text-5xl font-bold (Hero/Page Titles)
- H2: text-2xl md:text-3xl font-semibold (Section Headings)
- H3: text-xl md:text-2xl font-semibold (Block Titles)
- Body: text-base leading-relaxed (Primary Content)
- Small: text-sm (Metadata, Breadcrumbs)

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, gap-2
- Component spacing: p-4, p-6, gap-4
- Section spacing: p-8, py-12, gap-8
- Large containers: p-16, py-20

**Container Strategy:**
- Max width: max-w-7xl for main content
- Sidebar content: max-w-xs (fixed 320px on desktop)
- Reading width: max-w-3xl for text-heavy content

---

## Component Library

### Navigation
- **Top Navigation Bar:** Fixed header with logo, breadcrumbs, user avatar (minimal)
- **Breadcrumbs:** Always visible, showing Home → Session → Block path
- **Sidebar Navigation (BlockPage):** Sticky left sidebar listing all blocks in current session

### Content Cards (HomePage & SessionPage)
- **Session Cards:** Rounded corners (rounded-xl), subtle shadow, hover lift effect
- **Card Structure:** Thumbnail/icon, title, description, progress indicator, duration
- **Grid Layout:** grid-cols-1 md:grid-cols-2 lg:grid-cols-3 with gap-6

### Content Display (BlockPage)
- **Main Content Area:** White/dark surface card with generous padding (p-8)
- **Content Types:** Text, images, video embeds, code blocks, interactive elements
- **Typography Hierarchy:** Clear heading structure, ample line spacing

### Interactive Elements
- **Primary Buttons:** Filled with primary color, rounded-lg, px-6 py-3
- **Secondary Buttons:** Outline style with border-2, transparent bg
- **Icon Buttons:** Circular, 40x40px touch targets for mobile
- **Progress Indicators:** Linear bars showing completion percentage

---

## Images & Media

### Hero Section (HomePage)
- **Large Hero Image:** Modern learning environment or AI-themed abstract visual
- **Placement:** Full-width hero (h-[400px] md:h-[500px]) with gradient overlay
- **Content:** Centered text overlay with headline + subheadline + CTA button
- **Button Treatment:** Blurred background (backdrop-blur-md) for outline variant buttons

### Session/Block Thumbnails
- **Aspect Ratio:** 16:9 for video-style thumbnails
- **Placeholder:** Use gradient backgrounds or abstract AI patterns
- **Icons:** Use Heroicons for navigation, status indicators, and UI elements

---

## Page-Specific Layouts

### HomePage
1. Hero section with welcome message and overview
2. Featured/In-Progress sessions (if applicable)
3. All Sessions grid (3 columns desktop, 1 mobile)
4. Footer with quick links

### SessionPage
1. Session header with title, description, total blocks
2. Progress overview bar
3. Blocks grid (3 columns desktop, 1 mobile)
4. Navigation: Back to Home button

### BlockPage
1. Sticky sidebar (left) with all session blocks list
2. Main content area with breadcrumbs at top
3. Content with proper typography hierarchy
4. Bottom navigation: Previous/Next block buttons
5. Progress indicator in sidebar showing current position

---

## Responsive Behavior

**Breakpoints:**
- Mobile: 320px - 768px (single column, stacked nav)
- Tablet: 768px - 1024px (2 columns)
- Desktop: 1024px+ (3 columns, sidebar visible)

**Mobile Adaptations:**
- Sidebar becomes bottom drawer or hamburger menu
- Cards stack vertically
- Hero height reduces to h-[300px]
- Padding reduces: p-4 instead of p-8

---

## Accessibility & UX

- Minimum touch target: 44x44px for all interactive elements
- Focus states: 2px ring with primary color
- Skip to content link for keyboard users
- ARIA labels for navigation and progress
- Consistent dark mode across all inputs and surfaces

**Key Animation:** Subtle fade-in on content load, smooth page transitions (100-200ms), NO distracting animations during learning