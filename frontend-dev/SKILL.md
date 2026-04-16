---
name: frontend-dev
description: This skill provides the unified development standard for frontend ToC (面向消费者) systems. Use this skill when building user-facing applications such as e-commerce platforms, user portals, social apps, SaaS products, content platforms, or any consumer-oriented frontend interfaces. It offers project templates, configuration files, component patterns, and styling guidelines based on React 19 + TypeScript + Ant Design 6 + Tailwind CSS 4 technology stack. Trigger phrases: "frontend-dev", "frontend ToC", "user portal", "consumer app", "ToC system", "前端开发", "用户端", "面向消费者"
---

# Frontend ToC System Development Standard

## Purpose

This skill establishes the unified development standard for **frontend ToC (面向消费者) systems**. It provides templates, patterns, and guidelines to ensure consistency across all user-facing consumer applications.

## Scope

| Category | Description |
|----------|-------------|
| **Target Systems** | E-commerce, user portals, social apps, SaaS products, content platforms, marketplaces |
| **UI Pattern** | Horizontal header navigation + content + footer |
| **User Type** | End consumers, users, customers |

## Technology Stack

| Category | Technology | Version |
|----------|-------------|---------|
| Framework | React | ^19.2.4 |
| Language | TypeScript | ~5.9.3 |
| Build Tool | Vite | ^5.4.14 |
| UI Library | Ant Design | ^6.3.4 |
| CSS Framework | Tailwind CSS | ^4.2.2 |
| State Management | Zustand | ^5.0.12 |
| Data Fetching | React Query | ^5.95.2 |
| Routing | React Router | ^7.13.2 |
| HTTP Client | Axios | ^1.13.6 |
| Icons | @ant-design/icons | ^6.1.0 |

## Design System

### Color Palette

```css
/* Primary Colors - Modern Blue */
--color-primary-50: #eff6ff;
--color-primary-100: #dbeafe;
--color-primary-500: #3b82f6;
--color-primary-600: #2563eb;
--color-primary-700: #1d4ed8;

/* Ant Design Variables */
--ant-primary-color: #1677ff;
--ant-primary-hover: #4096ff;
--ant-primary-active: #0958d9;

/* Semantic Colors */
--ant-success-color: #52c41a;
--ant-warning-color: #faad14;
--ant-error-color: #ff4d4f;
--ant-info-color: #1677ff;

/* Text Colors */
--ant-text-primary: rgba(0, 0, 0, 0.88);
--ant-text-secondary: rgba(0, 0, 0, 0.65);
--ant-text-tertiary: rgba(0, 0, 0, 0.45);

/* Background */
--ant-bg-color: #f5f7fa;
--ant-bg-container: #ffffff;
```

### Typography

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
             'Helvetica Neue', Arial, sans-serif;
```

### Spacing (8px Rhythm)

```css
--space-xs: 8px;
--space-sm: 12px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;
--space-2xl: 48px;
--space-3xl: 64px;
```

### Border Radius (Ant Design 8px System)

```css
--ant-radius-sm: 4px;
--ant-radius-md: 6px;
--ant-radius-lg: 8px;   /* Default for cards, buttons */
--ant-radius-xl: 12px;
--ant-radius-2xl: 16px;
```

### Shadows

```css
/* Ant Design Shadows */
--ant-shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 6px -1px rgba(0, 0, 0, 0.02);
--ant-shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05);
--ant-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.04);
--ant-shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04);

/* Tailwind classes */
.shadow-sm { box-shadow: var(--ant-shadow-sm); }
.shadow-md { box-shadow: var(--ant-shadow-md); }
.shadow-lg { box-shadow: var(--ant-shadow-lg); }
```

### Layout Dimensions

```css
--header-height: 64px;
--content-max-width: 1168px;
--content-padding: 24px;
```

### Animations

```css
/* Duration */
--duration-fast: 150ms;
--duration-normal: 250ms;
--duration-slow: 400ms;

/* Easing */
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);

/* Animation Classes */
.animate-fade-in { animation: fadeIn var(--duration-slow) var(--ease-out); }
.animate-slide-up { animation: slideUp var(--duration-slow) var(--ease-out); }
.animate-scale-in { animation: scaleIn var(--duration-normal) var(--ease-bounce); }

/* Keyframes */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
```

---

## Design System Constraints 【Mandatory】

> **IMPORTANT**: These rules MUST be strictly followed. Violation will result in code review rejection and the code will be returned for correction.

### Border Radius Rules 【Required】- ToC 8px System

| Scenario | Tailwind Class | CSS Variable | Value | Note |
|----------|----------------|--------------|-------|------|
| Button | `rounded-lg` | `--ant-radius-lg` | 8px | 【Required】Primary button radius |
| Card | `rounded-lg` | `--ant-radius-lg` | 8px | 【Required】ToC unified 8px system |
| Avatar | `rounded-full` | `--radius-full` | 50% | 【Required】For circular avatars |
| Input | `rounded-lg` | `--ant-radius-lg` | 8px | 【Required】Form inputs |

### Prohibited Patterns 【Strictly Forbidden】

- [Forbidden] `rounded-xl` - **Forbidden** in ToC projects (uses 8px system)
- [Forbidden] `rounded-2xl` - **Forbidden** in ToC projects
- [Forbidden] `rounded-md` - 6px radius forbidden
- [Forbidden] `border-radius: 8px` - Inline styles for radius forbidden
- [Forbidden] `style={{ borderRadius: 8 }}` - Inline styles forbidden
- [Forbidden] `className="rounded"` - Generic class without suffix forbidden

### Shadow Rules 【Required】

| Scenario | Tailwind Class | CSS Variable | Note |
|----------|----------------|--------------|------|
| Default Card | `shadow-sm` | `--ant-shadow-sm` | Light shadow state |
| Hover Effect | `hover:shadow-md` | `--ant-shadow-md` | Deeper shadow on hover |
| Modal/Popup | `shadow-lg` / `shadow-xl` | `--ant-shadow-lg/xl` | Emphasized shadow |
| [Forbidden] | `shadow-[value]` | - | Custom numeric shadows forbidden |

### Color Usage Rules 【Required】

| Usage | Allowed | Forbidden | Reason |
|-------|---------|-----------|--------|
| Primary Text | `text-[var(--ant-primary-color)]`, `text-[#1677ff]` | `text-blue-500` | Consistency |
| Secondary Text | `text-[var(--ant-text-secondary)]` | `text-gray-500` | Use Ant Design variables |
| Background | Use `--ant-bg-color`, `--ant-bg-container` | `bg-gray-100`, `bg-blue-50` | Use Ant Design variables |

### State Color Usage 【Required】

| State | Color Variable | Usage |
|-------|----------------|-------|
| Success | `--ant-success-color` (#52c41a) | Positive actions, completed status |
| Warning | `--ant-warning-color` (#faad14) | Caution, pending actions |
| Error | `--ant-error-color` (#ff4d4f) | Destructive actions, errors |
| Info | `--ant-primary-color` (#1677ff) | Informational messages |

**Note**: Always use Ant Design color variables. Never use Tailwind default colors like `text-red-500` directly.

### Spacing Rules 【Required】

| Type | Allowed | Forbidden |
|------|---------|-----------|
| Spacing | `space-xs` (8px) / `space-sm` (12px) / `space-md` (16px) / `space-lg` (24px) / `space-xl` (32px) | `m-10` / `p-5` / `gap-7` |
| Inline | `margin: var(--ant-space-*)` | `margin: 10px` / `padding: 15px` |

### Animation Rules 【Required】

| Type | Allowed | Forbidden |
|------|---------|-----------|
| Animation Classes | `animate-fade-in` / `animate-slide-up` / `animate-scale-in` | `animation: fadeIn 0.5s` |
| Keyframes | Predefined only | Custom keyframes names |

---

## Component-Level Rules 【Mandatory】

### Button Usage

| Type | Usage | When to Use |
|------|-------|-------------|
| `type="primary"` | Ant Design primary color (`#1677ff`) | Primary actions, CTAs |
| `type="default"` | White background, border | Secondary actions |
| `danger` | Red background | Destructive actions (delete, remove) |
| `type="link"` | Text only | Tertiary actions, navigation |

```tsx
// ✅ Correct - Primary button with Ant Design
<Button type="primary" className="rounded-lg">
  Submit
</Button>

// ✅ Correct - Danger button for delete
<Button danger icon={<DeleteOutlined />} className="rounded-lg">
  Delete
</Button>

// ❌ Incorrect - Wrong border radius for ToC
<Button type="primary" className="rounded-xl">
  Submit
</Button>

// ❌ Incorrect - Using Tailwind color instead of semantic
<span className="text-blue-500">Price</span>
```

### Card Component

| Rule | Requirement |
|------|-------------|
| Border Radius | Always `rounded-lg` (8px) - never `rounded-xl` |
| Shadow | Use `shadow-sm` for default, `shadow-md` for hover |
| Image | Use `rounded-lg` on images inside cards |
| Hoverable | Use `hoverable` prop for product cards |

```tsx
// ✅ Correct - Product card with proper styling
<Card
  hoverable
  className="shadow-sm hover:shadow-md rounded-lg"
  cover={
    <img
      src={product.image}
      className="rounded-t-lg"
      alt={product.name}
    />
  }
>
  <Card.Meta title={product.name} />
</Card>

// ❌ Incorrect - Wrong border radius
<Card className="shadow-sm rounded-xl">
  <img src={product.image} alt={product.name} />
</Card>
```

### Form Layout

| Rule | Requirement |
|------|-------------|
| Layout | Use `layout="vertical"` for all ToC forms |
| Required Mark | Use `required` prop with `markerRender` for custom styling |
| Error Display | Use `validateStatus` and `help` props |
| Submit Button | Always include `loading` state during submission |

```tsx
// ✅ Correct
<Form layout="vertical">
  <Form.Item
    label="Email"
    name="email"
    rules={[{ required: true, message: 'Email is required' }]}
  >
    <Input className="rounded-lg" />
  </Form.Item>
  <Button type="primary" loading={isSubmitting} className="rounded-lg">
    Submit
  </Button>
</Form>

// ❌ Incorrect - Using rounded-xl
<Form layout="vertical">
  <Form.Item label="Email">
    <Input className="rounded-xl" />
  </Form.Item>
</Form>
```

---

## ESLint Configuration

To enforce these rules automatically, add the following to your ESLint configuration:

```javascript
// eslint.config.js
module.exports = {
  rules: {
    // Prevent inline styles
    'react/no-inline-styles': 'error',

    // Enforce Tailwind class usage
    'tailwindwindcss/migration': 'error',

    // Custom rules for this project
    'no-restricted-syntax': [
      'error',
      {
        selector: 'JSXAttribute[name.name="style"]',
        message: 'Inline styles are forbidden. Use Tailwind classes instead.',
      },
      {
        selector: 'JSXAttribute[name.name="className"]',
        message: 'Avoid rounded-xl/2xl in ToC projects. Use rounded-lg (8px).',
      },
    ],

    // Typography rules - forbid hardcoded font sizes
    'react/forbid-component-props': [
      'error',
      {
        forbid: [
          { propName: 'style', message: 'Use Tailwind classes instead of style prop' },
          { propName: 'className', patterns: [/rounded-(xl|2xl)/, /text-blue-\d+/, /text-gray-\d+/] },
        ],
      },
    ],

    // Enforce responsive design - warn on fixed widths
    'react/no-unknown-height': 'warn', // If using react-no-unknown-height plugin
  },
  plugins: ['tailwindcss'],
};

// For additional enforcement, add this to tailwind.config.js
/*
module.exports = {
  // ... existing config
  corePlugins: {
    // Ensure proper border radius enforcement
    borderRadius: (theme, { values }) => {
      // Only allow lg and full for ToC projects
      return {
        'none': '0',
        'sm': '2px',
        'DEFAULT': '4px',
        'md': '6px',
        'lg': '8px',
        'full': '9999px',
        // xl and 2xl removed for ToC consistency
      };
    },
  },
}
*/

---

## Violation Consequences

| Violation Type | Consequence |
|----------------|-------------|
| `rounded-xl` or `rounded-2xl` used | Code review rejection - ToC uses 8px system |
| Inline styles detected | Code review rejection |
| Forbidden Tailwind colors | Must be replaced with Ant Design variables |
| Custom shadow values | Must use CSS variables |
| Wrong border radius on components | Visual inconsistency will be flagged |

---

## Typography Rules 【Required】

### Font Family

| Usage | Font Stack | Fallback |
|-------|-----------|----------|
| Primary | `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto` | Helvetica, Arial, sans-serif |
| Monospace | `'SF Mono', 'Monaco', 'Inconsolata'` | 'Roboto Mono', monospace |

### Font Size Scale

| Level | Size | Usage | Tailwind Class |
|-------|------|-------|----------------|
| Display | 32px / 2rem | Hero sections | `text-4xl` |
| H1 | 28px / 1.75rem | Page titles | `text-3xl` |
| H2 | 24px / 1.5rem | Section headers | `text-2xl` |
| H3 | 20px / 1.25rem | Card titles | `text-xl` |
| Body | 14px / 0.875rem | Default text | `text-base` |
| Small | 12px / 0.75rem | Captions, labels | `text-sm` |
| Tiny | 10px / 0.625rem | Badges | `text-xs` |

### Font Weight Usage

| Weight | Value | Usage | Tailwind Class |
|--------|-------|-------|----------------|
| Regular | 400 | Body text | `font-normal` |
| Medium | 500 | Emphasized text | `font-medium` |
| Semibold | 600 | Prices, important labels | `font-semibold` |
| Bold | 700 | Headings | `font-bold` |

### Typography Rules

| Rule | Requirement |
|------|-------------|
| Line Height | Body text: 1.5, Headings: 1.2 |
| Letter Spacing | Headings: -0.025em, Body: 0 |
| Text Overflow | Use `truncate` for single line, `line-clamp-*` for multi-line |

```tsx
// ✅ Correct - Proper typography usage
<h1 className="text-2xl font-bold tracking-tight">Page Title</h1>
<p className="text-base text-[var(--ant-text-secondary)]">Product description</p>
<span className="text-lg font-semibold text-[var(--ant-primary-color)]">$99.00</span>

// ❌ Incorrect - Using hardcoded colors
<h1 style={{ fontSize: '24px', fontWeight: 700 }}>Title</h1>
<p style={{ fontSize: 14, color: '#595959' }}>Description</p>
```

---

## Responsive Design Rules 【Required】

### Breakpoints

| Breakpoint | Width | Device | Tailwind Prefix |
|-----------|-------|--------|----------------|
| xs | 0 - 575px | Mobile phones | - |
| sm | 576 - 767px | Large phones | `sm:` |
| md | 768 - 991px | Tablets | `md:` |
| lg | 992 - 1199px | Small laptops | `lg:` |
| xl | 1200px+ | Desktops | `xl:` |

### Responsive Container

| Container Type | Max Width | Padding | Usage |
|---------------|-----------|---------|-------|
| Content | 1168px | 24px | Main content area |
| Header | 100% | 24px | Navigation header |
| Card Grid | 100% | 16px | Product listings |

### Responsive Behavior Rules

| Component | Mobile (< 768px) | Desktop (>= 768px) |
|-----------|------------------|-------------------|
| Header | Hamburger menu, drawer | Full navigation |
| Product Grid | 1 column | 2-3 columns |
| Forms | Vertical layout | Vertical layout (recommended) |
| Cards | Full width | Fixed width in grid |

```tsx
// ✅ Correct - Responsive container
<div className="w-full max-w-[1168px] mx-auto px-4 md:px-6">
  {/* Content */}
</div>

// ✅ Correct - Responsive grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
  {/* Product Cards */}
</div>

// ✅ Correct - Responsive header
<Header className="flex items-center justify-between px-4 md:px-6">
  <Logo />
  <div className="hidden md:flex">Desktop Nav</div>
  <Button className="md:hidden">Menu</Button>
</Header>
```

### Touch Target Size

| Rule | Minimum Size | Reason |
|------|--------------|--------|
| Buttons | 44x44px | Touch accessibility |
| Product Cards | Min height 200px | Touch friendliness |
| Form Inputs | 44px height | Touch friendliness |

---

## Icon Usage Rules 【Required】

### Icon Library

| Library | Usage | Import |
|---------|-------|--------|
| `@ant-design/icons` | Primary icon library | `import { IconName } from '@ant-design/icons'` |
| Custom Icons | Only for brand-specific needs | SVG component |

### Icon Sizing

| Context | Size | Tailwind Class |
|---------|------|----------------|
| Inline with text | 16px / 1em | `text-base` (inherits) |
| Button icon | 16px | `text-base` |
| Product card icon | 20px | `text-lg` |
| Empty state icon | 48px | `text-5xl` |
| Hero icon | 64px | `text-6xl` |

### Icon Color

| Usage | Color | Tailwind Class |
|-------|-------|----------------|
| Primary action | `--ant-primary-color` | `text-[var(--ant-primary-color)]` |
| Secondary action | `--ant-text-tertiary` | `text-[var(--ant-text-tertiary)]` |
| Danger action | `--ant-error-color` | `text-[var(--ant-error-color)]` |
| Disabled | 30% opacity | `opacity-30` |

### Icon Usage Rules

| Rule | Requirement |
|------|-------------|
| Spacing | 8px gap between icon and text |
| Alignment | Vertically center icons with text |
| Loading | Use `<LoadingOutlined spin />` for loading states |
| Product Icons | Use consistent 20px size in product cards |

```tsx
// ✅ Correct - Icon with proper sizing and color
<Button icon={<ShoppingCartOutlined className="text-base" />}>
  Add to Cart
</Button>

// ✅ Correct - Empty state icon
<Result
  icon={<ShoppingCartIcon className="text-5xl text-[var(--ant-primary-color)]" />}
/>

// ❌ Incorrect - Inconsistent icon sizing
<Button icon={<Icon style={{ fontSize: 20 }} />}>Text</Button>
```

---

## Dark Mode Support 【Optional】

> Dark mode support is optional but recommended for improved user experience.

### Dark Mode Color Variables

```css
/* Light Mode (default) */
--ant-primary-color: #1677ff;
--ant-success-color: #52c41a;
--ant-warning-color: #faad14;
--ant-error-color: #ff4d4f;
--ant-text-primary: rgba(0, 0, 0, 0.88);
--ant-text-secondary: rgba(0, 0, 0, 0.65);
--ant-bg-color: #f5f7fa;
--ant-bg-container: #ffffff;

/* Dark Mode */
[data-theme='dark'] {
  --ant-primary-color: #1668dc;
  --ant-success-color: #49aa19;
  --ant-warning-color: #d89614;
  --ant-error-color: #dc4446;
  --ant-text-primary: rgba(255, 255, 255, 0.88);
  --ant-text-secondary: rgba(255, 255, 255, 0.65);
  --ant-bg-color: #f5f7fa;
  --ant-bg-container: #1f1f1f;
}
```

### Dark Mode Best Practices

| Rule | Requirement |
|------|-------------|
| Use Ant Design variables | All colors should use `--ant-*` variables |
| Test both themes | Verify UI in both light and dark modes |
| Ant Design ConfigProvider | Use `algorithm: theme.darkAlgorithm` for dark mode |
| Shadows | Use `--ant-shadow-*` variables |

```tsx
// ✅ Correct - Using Ant Design ConfigProvider for dark mode
<ConfigProvider
  theme={{
    algorithm: theme.darkAlgorithm,
    token: {
      colorPrimary: '#1677ff',
    },
  }}
>
  <App />
</ConfigProvider>

// ✅ Correct - Using CSS variables
<div className="bg-[var(--ant-bg-container)] text-[var(--ant-text-primary)]">
  Content adapts to theme
</div>

// ❌ Incorrect - Hardcoded colors
<div className="bg-white text-gray-800">
  Content
</div>
```

---

## Code Generation Checklist 【Must Check After Every Generation】

After generating any component or page code, immediately check the following:

```markdown
### Self-Check List
- [ ] **Border Radius**: Button/card/input use `rounded-lg` (8px), avatar uses `rounded-full`. NEVER use `rounded-xl` or `rounded-2xl`
- [ ] **Shadows**: Only `shadow-sm/md/lg/xl` with CSS variables, no custom numeric values
- [ ] **Colors**: Use `var(--ant-primary-color)` or `#1677ff`, Tailwind default colors forbidden
- [ ] **State Colors**: Use `--ant-success-color`/`--ant-warning-color`/`--ant-error-color` variables for states
- [ ] **Spacing**: Only `space-xs/sm/md/lg/xl` (8x multiples), `m-10` etc. forbidden
- [ ] **Animations**: Only `animate-fade-in/slide-up/scale-in`, custom keyframes forbidden
- [ ] **Inline Styles**: All styles must use Tailwind classes, `style={{}}` forbidden
- [ ] **Namespace**: ToC project uses `user_*` prefix (e.g., `user_token`, `client`)
- [ ] **Card Images**: Image inside card must use `rounded-t-lg` or `rounded-lg`, not `rounded-xl`
- [ ] **Form**: Use vertical layout, proper error display
- [ ] **Product Cards**: Use `hoverable` prop, proper shadow states
- [ ] **Typography**: Use proper font sizes, use `font-semibold` for prices, `font-medium` for labels
- [ ] **Responsive**: Use `md:`/`lg:` prefixes for responsive design, product grid 1 col mobile / 2-3 cols desktop
- [ ] **Icons**: Use `@ant-design/icons`, proper sizing (text-base for inline, text-5xl for empty states)
- [ ] **Dark Mode**: Use `--ant-*` CSS variables for colors, avoid hardcoded color values
```

---

## Code Validation Regex 【For Reference】

Use these regex patterns for code review or after generation:

```regex
# ✅ Allowed patterns
Border Radius: rounded-(lg|full)
Shadow: shadow-(sm|md|lg|xl)
Color: (ant-primary-color|primary|success|warning|error)
Spacing: (space-)?(xs|sm|md|lg|xl|2xl|3xl)
Animation: animate-(fade-in|slide-up|scale-in)
Naming: (user_)?[a-zA-Z]+

# ❌ Forbidden patterns
Border Radius: rounded-(xl|2xl|sm|base|md)
Shadow: shadow-\d+
Color: (text|bg|border)-(gray|blue|red|green|yellow|orange|violet|indigo|purple|pink)-\d+
Spacing: [mp]-\d+
Animation: animation:\s*
Inline: style=\{\{
```

---

## Correct vs Incorrect Examples

### ✅ Correct Examples

```tsx
// Card component - using rounded-lg (8px)
<Card className="shadow-sm hover:shadow-md transition-shadow rounded-lg">
  <Button className="rounded-lg">Submit</Button>
</Card>

// Avatar - using rounded-full for circular
<Avatar className="rounded-full">U</Avatar>

// Product card - proper styling for ToC
<Card
  hoverable
  className="shadow-sm hover:shadow-md rounded-lg"
  cover={
    <img
      src={product.image}
      className="rounded-t-lg"
      alt={product.name}
    />
  }
>
  <Card.Meta
    title={product.name}
    description={
      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold text-[var(--ant-primary-color)]">
          ${product.price}
        </span>
        <Button type="primary" className="rounded-lg">
          Add to Cart
        </Button>
      </div>
    }
  />
</Card>

// State colors - using Ant Design variables
<Alert
  type="success"
  message={<span className="text-[var(--ant-success-color)]">Success</span>}
/>

// Form with proper styling
<Form layout="vertical">
  <Form.Item label="Email" name="email" required>
    <Input className="rounded-lg" />
  </Form.Item>
</Form>
```

### ❌ Incorrect Examples

```tsx
// Card component - using forbidden rounded-xl
<Card className="shadow-sm rounded-xl">
  <Button className="rounded-lg">Submit</Button>
</Card>

// Product card - using forbidden radius and inline styles
<Card hoverable style={{ borderRadius: 12 }}>
  <img src={product.image} style={{ borderRadius: 12 }} alt={product.name} />
</Card>

// Color - using forbidden Tailwind colors
<span className="text-blue-500">Price</span>

// Image in card - using rounded-xl on image
<Card className="rounded-lg">
  <img src={product.image} className="rounded-xl" alt={product.name} />
</Card>

// Button - wrong radius
<Button type="primary" className="rounded-xl">
  Submit
</Button>

// State colors - using Tailwind defaults
<span className="text-red-500">Error</span>
<span className="text-green-500">Success</span>
```

---

## Namespace Isolation 【Mandatory】

| Project Type | Prefix | Example |
|--------------|--------|---------|
| Admin System | `admin_*` | `admin_token`, `adminApi`, `AdminLayout` |
| ToC System | `user_*` | `user_token`, `client`, `UserLayout` |

**Forbidden**: Using `admin_*` prefix in ToC project, or vice versa.

---

## Layout Pattern

```
┌──────────────────────────────────────────────────────────┐
│ [Logo]  [Nav 1] [Nav 2] [Nav 3] [Nav 4] ...  [User]    │
├──────────────────────────────────────────────────────────┤
│                                                          │
│                   [Content Area]                         │
│              max-width: 1168px, centered                 │
│                                                          │
├──────────────────────────────────────────────────────────┤
│                      © 2024                              │
└──────────────────────────────────────────────────────────┘
```

### Layout Features

- **Fixed Header**: Sticky navigation (64px height)
- **Horizontal Menu**: Desktop navigation
- **Mobile Drawer**: Side drawer for mobile
- **Content**: Max-width 1168px, centered with 24px padding
- **Sticky Footer**: Fixed copyright footer

## Component Patterns

### Header Logo Pattern

```tsx
<Link to="/" className="flex items-center gap-4 shrink-0 no-underline">
  <div style={{
    width: 36,
    height: 36,
    borderRadius: 8,
    background: 'linear-gradient(135deg, #1677ff, #0958d9)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 4px rgba(22, 119, 255, 0.3)',
  }}>
    <span style={{ color: '#fff', fontWeight: 700, fontSize: 13 }}>APP</span>
  </div>
  <span className="text-base font-semibold hide-mobile">
    Application Name
  </span>
</Link>
```

### User Dropdown Pattern

```tsx
<Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
  <Space className="cursor-pointer" style={{ padding: '6px 12px', borderRadius: 8 }}>
    <Avatar style={{ backgroundColor: '#1677ff' }} size="small">
      {user?.username?.charAt(0).toUpperCase() || 'U'}
    </Avatar>
    <span className="font-medium">{user?.username}</span>
  </Space>
</Dropdown>
```

### Mobile Drawer Pattern

```tsx
<Drawer
  title={<Logo />}
  placement="right"
  onClose={() => setDrawerVisible(false)}
  open={drawerVisible}
  width={280}
>
  <div className="flex items-center gap-3">
    <Avatar style={{ backgroundColor: '#1677ff' }} size="large">
      {user?.username?.charAt(0).toUpperCase() || 'U'}
    </Avatar>
    <div>
      <div className="font-medium">{user?.username}</div>
      <div className="text-sm text-tertiary">User</div>
    </div>
  </div>

  <Menu mode="inline" selectedKeys={[selectedKey]} items={menuItems} />

  <Button danger block icon={<LogoutOutlined />} onClick={handleLogout}>
    Logout
  </Button>
</Drawer>
```

### Content Page Pattern

```tsx
<div className="animate-fade-in">
  {/* Page content */}
</div>
```

### Login Page Pattern

```tsx
<div className="min-h-screen flex flex-col">
  {/* Header */}

  <Content className="flex-1">
    <div style={{ maxWidth: 1168, margin: '0 auto', padding: '24px' }}>
      {/* Login card */}
    </div>
  </Content>

  {/* Footer */}
</div>
```

## Interaction States

### Loading States

```tsx
// Page Loading (Skeleton)
<Skeleton active paragraph={{ rows: 8 }} />

// Button Loading
<Button type="primary" loading={isSubmitting}>
  {isSubmitting ? 'Submitting...' : 'Submit'}
</Button>

// Inline Loading
<Spin indicator={<LoadingOutlined spin />} />

// Content Skeleton
<Card loading={isLoading}>
  {!isLoading && <div>Actual content</div>}
</Card>
```

### Empty States

```tsx
// Empty State Component
<Empty
  image={Empty.PRESENTED_IMAGE_SIMPLE}
  description={
    <div className="text-center py-8">
      <p className="text-[var(--ant-text-tertiary)] mb-4">No data available</p>
      <Button type="primary" icon={<PlusOutlined />}>Get Started</Button>
    </div>
  }
/>

// Empty Cart / Wishlist
<Result
  icon={<ShoppingCartIcon className="text-5xl text-[var(--ant-primary-color)]" />}
  title="Your cart is empty"
  description="Start shopping to add items to your cart"
  extra={
    <Button type="primary" size="large" href="/products">
      Browse Products
    </Button>
  }
/>
```

### Error States

```tsx
// Error Boundary
class ErrorBoundary extends React.Component {
  render() {
    return (
      <Result
        status="error"
        title="Something went wrong"
        subTitle="We're sorry, something unexpected happened."
        extra={[
          <Button key="refresh" onClick={() => window.location.reload()}>Refresh Page</Button>,
          <Button key="home" type="primary" onClick={() => navigate('/')}>Go to Homepage</Button>
        ]}
      />
    )
  }
}

// API Error Alert
{error && (
  <Alert
    message="Error"
    description={error.response?.data?.message || 'Failed to load data. Please try again.'}
    type="error"
    showIcon
    closable
    className="mb-4"
  />
)}

// Form Validation Error
<Form.Item
  name="email"
  validateStatus="error"
  help="Please enter a valid email address"
>
  <Input placeholder="email@example.com" />
</Form.Item>
```

### Success Feedback

```tsx
// Success Message
<message type="success">Operation completed successfully!</message>

// Success Alert
<Alert
  message="Success"
  description="Your changes have been saved."
  type="success"
  showIcon
  closable
/>

// Success Page
<Result
  status="success"
  title="Payment Successful!"
  subTitle="Your order #12345 has been placed."
  extra={[
    <Button key="orders" type="primary" href="/orders">View Orders</Button>,
    <Button key="continue" href="/products">Continue Shopping</Button>
  ]}
/>
```

## Global CSS Patterns

### Utility Classes

```css
/* Flex */
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.flex-1 { flex: 1; }

/* Spacing - 8px rhythm */
.gap-xs { gap: var(--space-xs); }
.gap-sm { gap: var(--space-sm); }
.gap-md { gap: var(--space-md); }
.gap-lg { gap: var(--space-lg); }

/* Text */
.text-xs { font-size: 12px; }
.text-sm { font-size: 13px; }
.text-base { font-size: 14px; }
.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }

/* Border Radius */
.rounded-lg { border-radius: var(--ant-radius-lg); }
.rounded-xl { border-radius: var(--ant-radius-xl); }

/* Shadows */
.shadow-sm { box-shadow: var(--ant-shadow-sm); }
.shadow-md { box-shadow: var(--ant-shadow-md); }
.shadow-lg { box-shadow: var(--ant-shadow-lg); }
```

### Ant Design Overrides

```css
/* Card - 8px radius */
.ant-card {
  border-radius: var(--ant-radius-lg) !important;
}

/* Button - Primary brand color */
.ant-btn-primary {
  background: var(--ant-primary-color) !important;
  border-color: var(--ant-primary-color) !important;
}

/* Menu - Selected item */
.ant-menu-item-selected {
  color: #1677ff !important;
}
```

## Responsive Design

### Breakpoints

```css
/* Mobile First Approach */
/* xs: 0 - 575px   - Phones */
/* sm: 576px - 767px  - Large phones */
/* md: 768px - 991px  - Tablets */
/* lg: 992px - 1199px - Small laptops */
/* xl: 1200px+ - Desktops */
```

### Content Responsive Behavior

```tsx
// Responsive Container
<div className="w-full max-w-[1168px] mx-auto px-4 md:px-6">
  {/* Content */}
</div>

// Responsive Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
  {/* Cards */}
</div>
```

### Mobile Optimization

```tsx
// Mobile Menu Drawer
const MobileMenu = ({ open, onClose }) => (
  <Drawer
    title={<Logo />}
    placement="right"
    onClose={onClose}
    open={open}
    width={300}
    styles={{ body: { padding: 0 } }}
  >
    <div className="p-4 border-b">
      <UserInfo />
    </div>
    <Menu
      mode="inline"
      selectedKeys={[currentPath]}
      items={menuItems}
      onClick={() => onClose()}
    />
    <div className="p-4 border-t">
      <Button danger block icon={<LogoutOutlined />}>
        Logout
      </Button>
    </div>
  </Drawer>
);

// Touch-friendly targets (min 44x44px)
<button className="min-h-[44px] min-w-[44px]">
  Touch Target
</button>
```

## Accessibility

### Keyboard Navigation

```tsx
// Focus management
useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = 'hidden';
  }
  return () => {
    document.body.style.overflow = '';
  };
}, [isOpen]);

// Keyboard shortcuts
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    // Escape to close modals/drawers
    if (e.key === 'Escape' && isDrawerOpen) {
      setDrawerOpen(false);
    }
    // Cmd/Ctrl + K for search
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
  };
  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, [isDrawerOpen]);
```

### ARIA Guidelines

```tsx
// Semantic HTML
<main role="main" aria-label="Main content">
  <header role="banner">
    <nav role="navigation" aria-label="Main navigation">
      {/* Nav items */}
    </nav>
  </header>
</main>

// Accessible Links
<a href="/products" aria-label="View all products">Products</a>

// Accessible Buttons
<Button
  loading={isLoading}
  aria-label={isLoading ? 'Processing payment' : 'Proceed to checkout'}
>
  {isLoading ? 'Processing...' : 'Checkout'}
</Button>

// Form Labels
<Form.Item label={<label htmlFor="email">Email Address</label>}>
  <Input id="email" aria-describedby="email-help" />
</Form.Item>
<span id="email-help" className="text-xs text-gray-500">
  We'll never share your email
</span>
```

### Color Contrast

```css
/* WCAG AA Compliance (4.5:1 for normal text) */
.text-primary { color: #3b82f6; }     /* On white: 3.9:1 - Use darker */
.text-primary-700 { color: #1d4ed8; } /* On white: 7.3:1 - Pass */

/* Large text (18px+) requires 3:1 */
.text-lg { color: #3b82f6; }           /* On white: 3.9:1 - Pass */
```

## Performance Guidelines

### Code Splitting

```tsx
// Route-based splitting
const Home = React.lazy(() => import('./pages/Home'));
const Products = React.lazy(() => import('./pages/Products'));
const ProductDetail = React.lazy(() => import('./pages/ProductDetail'));

<Suspense fallback={<PageSkeleton />}>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/:id" element={<ProductDetail />} />
  </Routes>
</Suspense>
```

### Image Optimization

```tsx
// Next/Image alternative for Vite
import { lazy, Suspense } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

<LazyLoadImage
  src={product.image}
  alt={product.name}
  effect="blur"
  placeholder={<Skeleton.Image />}
  className="w-full h-48 object-cover rounded-lg"
/>
```

### Bundle Optimization

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom', 'react-router-dom'],
          'antd': ['antd', '@ant-design/icons'],
          'utils': ['axios', 'zustand', '@tanstack/react-query'],
        },
      },
    },
  },
})
```

### Memoization

```tsx
// React.memo for list items
const ProductCard = React.memo(({ product, onAddToCart }: ProductCardProps) => {
  return (
    <Card hoverable className="h-full">
      <img src={product.image} alt={product.name} />
      <Card.Meta title={product.name} description={product.price} />
      <Button onClick={() => onAddToCart(product.id)}>Add to Cart</Button>
    </Card>
  );
});

// useMemo for expensive computations
const filteredProducts = useMemo(() => {
  return products.filter(p => p.category === selectedCategory);
}, [products, selectedCategory]);

// useCallback for event handlers
const handleAddToCart = useCallback((productId: string) => {
  addToCart(productId);
  message.success('Added to cart');
}, [addToCart]);
```

## API Client Pattern

```typescript
// utils/auth.ts
import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000,
})

// Request interceptor
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('user_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('user_token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)
```

## State Management Pattern

```typescript
// stores/authStore.ts
import { create } from 'zustand'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

const getStoredAuth = () => {
  const token = localStorage.getItem('user_token')
  const user = localStorage.getItem('user')
  return { token, user, isAuthenticated: !!(token && user) }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  ...getStoredAuth(),
  isLoading: false,
  error: null,
  // ... methods
}))
```

## Routing Pattern

```tsx
// App.tsx
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#3b82f6',
          borderRadius: 8,
        },
      }}
    >
      <AntApp>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><UserLayout /></ProtectedRoute>}>
              <Route index element={<Navigate to="/home" replace />} />
              <Route path="home" element={<Home />} />
              <Route path="products" element={<Products />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AntApp>
    </ConfigProvider>
  </QueryClientProvider>
)
```

## Tailwind Configuration

```javascript
// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        }
      }
    },
  },
  plugins: [],
}
```

## Vite Configuration

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

## Project Structure

```
user-frontend-template/
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
├── index.html
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── api/
    │   └── billing.ts
    ├── components/
    │   └── UserLayout.tsx
    ├── pages/
    │   ├── Auth/
    │   │   ├── Login.tsx
    │   │   └── Register.tsx
    │   └── Shared/
    ├── stores/
    │   └── authStore.ts
    ├── types/
    │   └── index.ts
    └── utils/
        └── auth.ts
```

## How to Use This Skill

### Creating a New Page

1. Create page component in `src/pages/{Module}/`
2. Use UserLayout with `<Outlet />` for nested routing
3. Follow responsive design patterns
4. Use Tailwind utility classes
5. Import API functions from `@/utils/auth` or `@/api/`:

```tsx
// Example: src/pages/Products/index.tsx
import { Card, Row, Col, Typography, Button, message, Skeleton } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { client } from '@/utils/auth';

const { Title, Paragraph } = Typography;

export const ProductsPage = () => {
  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => client.get('/products'),
  });

  const handleAddToCart = (productId: string) => {
    message.success('Added to cart');
  };

  if (isLoading) {
    return (
      <div className="animate-fade-in">
        <Title level={2}>Products</Title>
        <Row gutter={[16, 16]}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Col key={i} xs={24} sm={12} md={8}>
              <Card>
                <Skeleton active />
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <Title level={2} className="mb-2">Our Products</Title>
        <Paragraph type="secondary">
          Browse our collection of premium products
        </Paragraph>
      </div>

      <Row gutter={[16, 16]}>
        {products?.data.map((product) => (
          <Col key={product.id} xs={24} sm={12} md={8}>
            <Card
              hoverable
              cover={
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-48 object-cover"
                />
              }
            >
              <Card.Meta
                title={product.name}
                description={
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-[#1677ff]">
                      ${product.price}
                    </span>
                    <Button
                      type="primary"
                      icon={<ShoppingCartOutlined />}
                      onClick={() => handleAddToCart(product.id)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};
```

### Adding New API Endpoints

1. Add API function to `src/utils/auth.ts` or `src/api/`
2. Follow Axios pattern with interceptors
3. Use TypeScript interfaces for type safety:

```typescript
// src/types/api.ts
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

// src/api/products.ts
import { client } from '@/utils/auth';

export const productsApi = {
  list: (params?: { page?: number; category?: string }) =>
    client.get<PaginatedResponse<Product>>('/products', { params }),

  get: (id: string) =>
    client.get<ApiResponse<Product>>(`/products/${id}`),

  create: (data: CreateProductDto) =>
    client.post<ApiResponse<Product>>('/products', data),
};
```

### Styling Guidelines

1. Use CSS variables from `index.css` for theming
2. Follow 8px spacing rhythm
3. Use `var(--ant-radius-lg)` (8px) for cards/buttons
4. Use `.hide-mobile` and `.hide-desktop` for responsiveness

## Troubleshooting

### Common Issues

**1. Ant Design 6 styles not applied**
```tsx
// Ensure ConfigProvider is wrapping the app
<ConfigProvider
  theme={{
    token: {
      colorPrimary: '#3b82f6',
      borderRadius: 8,
    },
  }}
>
  <App />
</ConfigProvider>
```

**2. React Query not refetching**
```tsx
// Use queryClient.invalidateQueries after mutations
const queryClient = useQueryClient();
queryClient.invalidateQueries({ queryKey: ['products'] });
```

**3. Tailwind CSS v4 not working with Vite**
```tsx
// vite.config.ts - ensure tailwindcss plugin is added
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

**4. React Router 7 loader data not available**
```tsx
// Use useLoaderData hook properly
import { useLoaderData } from 'react-router-dom';

export const loader = async () => {
  return { user: await getUser() };
};

export default function ProfilePage() {
  const { user } = useLoaderData();
  return <div>Hello, {user.name}</div>;
}
```

**5. Bundle size too large**
```bash
# Analyze bundle
npm run build -- --analyze

# Ensure code splitting
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));
```

**6. Mobile drawer not closing on navigation**
```tsx
<Menu
  mode="inline"
  onClick={({ key }) => {
    navigate(key);
    setDrawerOpen(false); // Close drawer on item click
  }}
  items={menuItems}
/>
```

**7. Zustand state not persisting**
```tsx
// Use persist middleware
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      addItem: (item) => set((state) => ({ items: [...state.items, item] })),
    }),
    {
      name: 'cart-storage',
    }
  )
);
```

## Template Location

```
.codebuddy/skills/frontend-dev/assets/user-frontend-template/
```
