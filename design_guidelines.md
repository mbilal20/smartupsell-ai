# SmartUpsell AI - Design Guidelines

## Design Approach

**Selected System:** Shopify Polaris Design System

**Rationale:** As a Shopify embedded app, Polaris ensures native consistency with Shopify Admin, reduces merchant learning curve, and guarantees App Store compliance. The admin extension must feel like a natural part of Shopify's ecosystem.

**Key Design Principles:**
1. **Native Integration:** Seamless fit within Shopify Admin environment
2. **Clarity Over Decoration:** Information-dense interfaces prioritize readability and quick decision-making
3. **Predictable Interactions:** Standard Polaris patterns for familiar merchant workflows
4. **Theme Flexibility:** Storefront widget adapts to any merchant theme without conflict

---

## Typography

### Admin App Extension (Polaris Typography)
- **Headings:** SF Pro Display (Polaris default)
  - Page Title: 20px/28px, weight 600
  - Section Headers: 16px/24px, weight 600
  - Card Titles: 14px/20px, weight 600
- **Body Text:** SF Pro Text
  - Primary: 14px/20px, weight 400
  - Secondary/Helper: 13px/18px, weight 400
  - Product metadata: 13px/18px, weight 400
- **Action Text:**
  - Buttons: 14px, weight 500
  - Links: 14px, weight 400, underline on hover

### Theme Widget (Storefront)
- **Inherit theme fonts** for seamless integration
- **Upsell Text:** 14-15px/22px, weight 400-500
- **Product Links:** 14px, weight 500, inherit theme link styling
- **CTA Buttons:** Match theme button typography exactly

---

## Layout System

### Spacing Primitives (Tailwind Units)
**Core spacing values: 2, 4, 6, 8, 12, 16**

- **Micro spacing:** p-2, gap-2 (8px) - tight element groupings
- **Standard spacing:** p-4, gap-4, m-4 (16px) - default component padding, list items
- **Section spacing:** p-6, py-8 (24px, 32px) - card padding, section breaks
- **Major spacing:** py-12, mb-16 (48px, 64px) - page sections, major separations

### Admin Extension Layout
```
Container Structure:
- Page wrapper: p-4 md:p-6
- Card components: p-4 md:p-6
- List items: py-4, px-0
- Button groups: gap-2
- Form fields: mb-4
```

### Theme Widget Layout
```
Widget container:
- Padding: p-4 (adapts to theme spacing)
- Margin-top: mt-4 (separation from Add to Cart)
- Max-width: constrained by theme product layout
- Gap between suggestions: gap-2
```

---

## Component Library

### A. Admin App Extension Components

**1. Product Review Interface**
- **Layout:** Full-width card-based design
- **Product Header:**
  - Product image thumbnail (60x60px, rounded)
  - Product title (truncate after 2 lines)
  - Product price and SKU (secondary text)
  - Layout: flex row, gap-4, items-center
  
**2. AI Suggestion Cards**
- **Container:** Grid layout, gap-4
- **Each suggestion card:**
  - Border treatment (Polaris card style)
  - Padding: p-4
  - Suggestion text: body text size, leading-relaxed
  - Action buttons footer: flex justify-between, mt-4
  - Approve button (primary) + Regenerate icon button (secondary)
  
**3. Generation Status Indicators**
- **Badge component:** Polaris Badge
  - "Generating..." (informational)
  - "Approved" (success)
  - "Needs Review" (warning)
- Positioned top-right of product card

**4. Bulk Actions Toolbar**
- **Sticky header:** Fixed position during scroll
- Height: h-16
- Padding: px-6, py-4
- Actions: "Approve All", "Regenerate All", "Dismiss"
- Layout: flex justify-between items-center

**5. Empty States**
- **Icon:** Large Polaris icon (48x48px)
- **Heading:** 16px, weight 600
- **Description:** 14px, max-w-md, centered
- **Action Button:** Primary, mt-6

### B. Theme Widget Components

**1. Upsell Container**
- **Structure:** Single column, stacked vertically
- **Background:** Subtle background (theme-compatible)
- **Border:** 1px solid, rounded corners (4-6px)
- **Padding:** p-4
- **Margin:** mt-4 (below Add to Cart)

**2. Upsell Text Display**
- **Icon prefix:** Small check or sparkle icon (16x16px)
- **Text layout:** flex items-start, gap-2
- **Text styling:** Inherit from theme, slight emphasis
- **Max-width:** Full product column width

**3. Product Link Buttons**
- **Style:** Minimal, underlined text links or subtle pill buttons
- **Layout:** Inline within text or stacked below
- **Spacing:** mt-2 between multiple links
- **Hover:** Inherit theme link hover states

### C. Navigation & Controls

**Admin Extension Navigation:**
- **Tab Navigation:** Polaris Tabs component
  - Tabs: "Overview", "Settings", "Billing"
  - Border-bottom separator
  - Active state highlight
  
**Modal Dialogs:**
- **Regeneration Confirmation:** Standard Polaris Modal
- **Width:** max-w-md
- **Padding:** p-6
- **Button layout:** flex justify-end, gap-2

### D. Form Elements

**Settings Interface:**
- **Form groups:** mb-6
- **Label:** 14px, weight 600, mb-2
- **Input fields:** Polaris TextField
  - Height: h-10
  - Padding: px-3
  - Border: 1px solid
  - Focus state: 2px border
- **Toggles:** Polaris Switch component
- **Help text:** 13px, mt-1

**Billing Controls:**
- **Plan cards:** Grid 2 columns (Free vs Pro)
- **Card structure:**
  - Header: Plan name + price
  - Features list: gap-2, checkmark icons
  - CTA button: w-full, mt-4
  - Current plan indicator: badge

---

## Data Display Patterns

**Product Lists:**
- **Resource List:** Polaris ResourceList component
- **Item structure:**
  - Media thumbnail: 40x40px
  - Text content: flex-1, truncate
  - Action buttons: flex-shrink-0
  - Dividers between items

**AI Generation Stats:**
- **Metrics display:** Grid 3 columns on desktop, 1 on mobile
- **Stat card:**
  - Large number: 24px, weight 700
  - Label: 13px, secondary text
  - Padding: p-4
  - Border or background treatment

**Loading States:**
- **Skeleton screens:** Polaris SkeletonBodyText + SkeletonDisplayText
- **Spinner:** Centered, 32x32px
- **Progress bars:** Polaris ProgressBar for batch operations

---

## Responsive Behavior

### Admin Extension
- **Desktop (>768px):** 2-column suggestion grid, side-by-side product details
- **Tablet (768px):** Single column suggestions, stacked product info
- **Mobile (<640px):** Full-width cards, stacked buttons, minimized product thumbnails

### Theme Widget
- **All viewports:** Single column, full-width within product column
- **Text wrapping:** Normal line breaks, no horizontal scroll
- **Button stacking:** Vertical stack on narrow viewports (<480px)

---

## Accessibility Standards

- **Color contrast:** WCAG AA minimum (4.5:1 for text)
- **Focus indicators:** 2px visible outline on all interactive elements
- **Keyboard navigation:** Full tab-through support
- **Screen reader labels:** aria-label on icon buttons
- **Form validation:** Inline error messages with clear descriptions
- **Skip links:** "Skip to content" for admin pages
- **Touch targets:** Minimum 44x44px for all buttons/links

---

## Animation Guidelines

**Minimal, Purposeful Motion Only:**

**Admin Extension:**
- **Card appearances:** Subtle fade-in (200ms) on data load
- **Status changes:** Badge color transitions (150ms)
- **Button states:** Standard hover/active (no custom animations)
- **Modal entrance:** Polaris default modal animation

**Theme Widget:**
- **NO animations** - must be theme-neutral and performant
- **Exception:** Subtle fade-in if content loads async (300ms max)

---

## Images

**Admin Extension:**
- **Product thumbnails:** Square cropped, 40x40px (lists), 60x60px (detail view)
- **Empty state illustrations:** Polaris-style line art illustrations (optional)
- **App icon:** 128x128px, displayed in Shopify app listings only

**Theme Widget:**
- **No images** - text-only for maximum theme compatibility

---

## Interaction Patterns

**Approve/Reject Flow:**
1. Merchant views suggestions in card grid
2. Clicks "Approve" on preferred suggestion
3. Immediate badge update to "Approved" (optimistic UI)
4. Auto-save confirmation toast (Polaris Toast)
5. Other suggestions dim/collapse (optional)

**Regenerate Flow:**
1. Click regenerate icon button
2. Loading spinner replaces suggestion text
3. New suggestion fades in (200ms)
4. Focus returns to suggestion card

**Bulk Operations:**
1. Select multiple products via checkbox
2. Toolbar appears at top with bulk action buttons
3. Confirmation modal for destructive actions
4. Loading state during processing
5. Success/error toasts for feedback