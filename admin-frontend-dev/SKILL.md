---
name: admin-frontend-dev
description: This skill provides the unified development standard for backend management systems (admin dashboards). Use this skill when building internal management systems such as admin dashboards, ERP, CRM, SCM, data management platforms, or any backend admin interfaces. It offers project templates, configuration files, component patterns, and styling guidelines based on React 18 + TypeScript + Ant Design 5 + Tailwind CSS 3 technology stack. Trigger phrases: "admin-frontend-dev", "backend management system", "admin dashboard", "internal system", "后台管理系统", "管理后台"
---

# Backend Management System Frontend Development Standard

## Purpose

This skill establishes the unified development standard for **backend management systems** (internal admin interfaces). It provides templates, patterns, and guidelines to ensure consistency across all admin/management frontend projects.

## Scope

| Category | Description |
|----------|-------------|
| **Target Systems** | Admin dashboards, ERP, CRM, SCM, data management platforms, internal tools |
| **UI Pattern** | Sidebar navigation + header with user menu |
| **User Type** | Internal staff, administrators, operators |

## Technology Stack

| Category | Technology | Version |
|----------|-------------|---------|
| Framework | React | ^18.3.1 |
| Language | TypeScript | ^5.5.3 |
| Build Tool | Vite | ^5.4.11 |
| UI Library | Ant Design | ^5.15.0 |
| CSS Framework | Tailwind CSS | 3.4.17 |
| State Management | Zustand | ^4.5.1 |
| Data Fetching | React Query | ^5.24.1 |
| Routing | React Router | ^6.22.3 |
| HTTP Client | Axios | ^1.6.7 |
| Icons | @ant-design/icons | ^5.3.0 |

## Design System

### Color Palette

```css
/* Primary Colors */
--color-primary: #1890ff;
--color-primary-dark: #096dd9;
--color-primary-light: #40a9ff;

/* Semantic Colors */
--color-success: #52c41a;
--color-warning: #faad14;
--color-error: #f5222d;

/* Background Colors */
--color-bg: #f0f2f5;
--color-bg-white: #ffffff;

/* Text Colors */
--color-text-primary: #262626;
--color-text-secondary: #595959;
--color-text-tertiary: #8c8c8c;
```

### Typography

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC',
             'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue',
             Helvetica, Arial, sans-serif;
```

### Spacing (8px Rhythm)

```css
--space-xs: 4px;   /* 0.5x */
--space-sm: 8px;   /* 1x */
--space-md: 12px;  /* 1.5x */
--space-lg: 16px;  /* 2x */
--space-xl: 24px;  /* 3x */
--space-2xl: 32px; /* 4x */
--space-3xl: 48px; /* 6x */
```

### Border Radius

- Small: `4px`
- Default (cards, buttons): `6px`
- Large (modals): `16px`

### Shadows

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 6px -1px rgba(0, 0, 0, 0.02);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.04);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04);

/* Tailwind classes */
.shadow-sm { box-shadow: var(--shadow-sm); }
.shadow-md { box-shadow: var(--shadow-md); }
.shadow-lg { box-shadow: var(--shadow-lg); }
.shadow-xl { box-shadow: var(--shadow-xl); }
```

### Layout Dimensions

```css
--sidebar-width: 220px;
--sidebar-collapsed-width: 64px;
--header-height: 56px;
--content-max-width: 1440px;
```

### Animations

```css
/* Duration */
--duration-fast: 150ms;
--duration-normal: 300ms;
--duration-slow: 500ms;

/* Easing */
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.45, 0, 0.55, 1);

/* Animations */
.animate-fade-in { animation: fadeIn var(--duration-slow) var(--ease-out); }
.animate-slide-up { animation: slideUp var(--duration-slow) var(--ease-out); }
.animate-scale-in { animation: scaleIn var(--duration-normal) var(--ease-out); }

/* Keyframes */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(10px); }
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

### Border Radius Rules 【Required】

| Scenario | Tailwind Class | CSS Variable | Value | Note |
|----------|----------------|--------------|-------|------|
| Button | `rounded-lg` | `--radius-btn` | 8px | 【Required】Primary button radius |
| Card | `rounded-xl` | `--radius-card` | 12px | 【Required】For card containers |
| Avatar | `rounded-full` | `--radius-full` | 50% | 【Required】For circular avatars |
| Input | `rounded-lg` | `--radius-input` | 8px | 【Required】Form inputs |

### Prohibited Patterns 【Strictly Forbidden】

- [Forbidden] `rounded-sm` / `rounded-base` - Small radius forbidden (4px/0px)
- [Forbidden] `rounded-md` - **Forbidden** in Admin projects
- [Forbidden] `rounded-2xl` - **Forbidden** in Admin projects
- [Forbidden] `border-radius: 6px` - Inline styles for radius forbidden
- [Forbidden] `style={{ borderRadius: 8 }}` - Inline styles forbidden
- [Forbidden] `className="rounded"` - Generic class without suffix forbidden

### Shadow Rules 【Required】

| Scenario | Tailwind Class | CSS Variable | Note |
|----------|----------------|--------------|------|
| Default Card | `shadow-sm` | `--shadow-sm` | Light shadow state |
| Hover Effect | `hover:shadow-md` | `--shadow-md` | Deeper shadow on hover |
| Modal/Popup | `shadow-xl` | `--shadow-xl` | Emphasized shadow |
| [Forbidden] | `shadow-[value]` | - | Custom numeric shadows forbidden |

### Color Usage Rules 【Required】

| Usage | Allowed | Forbidden | Reason |
|-------|---------|-----------|--------|
| Primary Text | `text-primary`, `text-[#1890ff]` | `text-blue-500` | Consistency |
| Secondary Text | `text-text-secondary` | `text-gray-500` | Use semantic colors |
| Background | `bg-primary-light`, `bg-bg-white` | `bg-blue-50`, `bg-blue-100` | Use custom variables |

### State Color Usage 【Required】

| State | Color Variable | Usage |
|-------|----------------|-------|
| Success | `--color-success` (#52c41a) | Positive actions, completed status |
| Warning | `--color-warning` (#faad14) | Caution, pending actions |
| Error | `--color-error` (#f5222d) | Destructive actions, errors |
| Info | `--color-primary` (#1890ff) | Informational messages |

**Note**: Always use semantic color variables. Never use Tailwind default colors like `text-red-500` directly.

### Spacing Rules 【Required】

| Type | Allowed | Forbidden |
|------|---------|-----------|
| Spacing | `space-xs` (4px) / `space-sm` (8px) / `space-md` (12px) / `space-lg` (16px) / `space-xl` (24px) | `m-10` / `p-5` / `gap-7` |
| Inline | `margin: var(--space-*)` | `margin: 10px` / `padding: 15px` |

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
| `type="primary"` | Gradient background (`linear-gradient(135deg, #1890ff, #40a9ff)`) | Primary actions, CTAs |
| `type="default"` | White background, border | Secondary actions |
| `danger` | Red background | Destructive actions (delete, remove) |
| `type="link"` | Text only | Tertiary actions, navigation |

```tsx
// ✅ Correct - Primary button with gradient
<Button
  type="primary"
  style={{
    background: 'linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)',
    border: 'none',
  }}
>
  Submit
</Button>

// ✅ Correct - Danger button for delete
<Button danger icon={<DeleteOutlined />}>
  Delete
</Button>

// ❌ Incorrect - Using default Ant Design primary
<Button type="primary">Submit</Button>
```

### Table Component

| Rule | Requirement |
|------|-------------|
| Loading State | Use `<Skeleton active paragraph={{ rows: 6 }} />` |
| Pagination | Always enable, use Ant Design default |
| Row Actions | Place in last column, use `Space` for grouping |
| Empty State | Show `<Empty />` component |

```tsx
// ✅ Correct
<Table
  loading={isLoading && <Skeleton active paragraph={{ rows: 6 }} />}
  dataSource={data}
  rowKey="id"
  pagination={{ pageSize: 10 }}
  columns={[
    { title: 'Name', dataIndex: 'name' },
    {
      title: 'Actions',
      render: (_, record) => (
        <Space>
          <Button size="small">Edit</Button>
          <Button size="small" danger>Delete</Button>
        </Space>
      ),
    },
  ]}
/>

// ❌ Incorrect - Inline loading prop
<Table loading={isLoading} />
```

### Form Layout

| Rule | Requirement |
|------|-------------|
| Layout | Use `layout="vertical"` for complex forms |
| Required Mark | Use `required` prop, not custom asterisk |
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
    <Input />
  </Form.Item>
  <Button type="primary" loading={isSubmitting}>
    Submit
  </Button>
</Form>

// ❌ Incorrect - Horizontal layout for vertical forms
<Form layout="horizontal">
  <Form.Item label="Email">
    <Input />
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
        selector: 'CallExpression[callee.name="classNames"][arguments.length > 1]',
        message: 'Avoid className with multiple arguments. Use template literals.',
      },
    ],

    // Typography rules
    'react/forbid-component-props': [
      'error',
      {
        forbid: [
          { propName: 'style', message: 'Use Tailwind classes instead of style prop' },
          { propName: 'className', patterns: [/text-gray-\d+/, /bg-gray-\d+/, /rounded-(sm|base|md|2xl)/] },
        ],
      },
    ],

    // Responsive design - warn on non-responsive containers
    'react/require-default-props': 'off',
  },
  plugins: ['tailwindcss'],
};

// For additional enforcement, add this to tailwind.config.js
/*
module.exports = {
  // ... existing config
  plugins: [
    require('@tailwindcss/forms'), // Enforce form styles
    require('tailwindcss-scoped-preflight'), // Scoped preflight if needed
  ],
  rules: {
    // Custom utility to enforce 8px spacing
    'spacing': (value) => value % 8 === 0 || value.includes('space-'),
  },
}
*/

---

## Violation Consequences

| Violation Type | Consequence |
|----------------|-------------|
| Inline styles detected | Code review rejection |
| Forbidden Tailwind colors | Must be replaced with semantic colors |
| Incorrect border radius | Will break visual consistency |
| Custom shadow values | Must use CSS variables |

**When in doubt**: Always prefer semantic colors and CSS variables over Tailwind defaults.

---

## Typography Rules 【Required】

### Font Family

| Usage | Font Stack | Fallback |
|-------|-----------|----------|
| Primary | `-apple-system, BlinkMacSystemFont, 'Segoe UI'` | Roboto, Helvetica, Arial, sans-serif |
| CJK Support | `'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei'` | For Chinese characters |
| Monospace | `'SF Mono', 'Monaco', 'Inconsolata'` | 'Roboto Mono', monospace |

### Font Size Scale

| Level | Size | Usage | Tailwind Class |
|-------|------|-------|----------------|
| Display | 32px / 2rem | Page titles | `text-4xl` |
| H1 | 28px / 1.75rem | Section headers | `text-3xl` |
| H2 | 24px / 1.5rem | Page titles | `text-2xl` |
| H3 | 20px / 1.25rem | Card titles | `text-xl` |
| Body | 14px / 0.875rem | Default text | `text-base` |
| Small | 12px / 0.75rem | Captions, labels | `text-sm` |
| Tiny | 10px / 0.625rem | Badges | `text-xs` |

### Font Weight Usage

| Weight | Value | Usage | Tailwind Class |
|--------|-------|-------|---------------|
| Regular | 400 | Body text | `font-normal` |
| Medium | 500 | Emphasized text | `font-medium` |
| Semibold | 600 | Labels, subheadings | `font-semibold` |
| Bold | 700 | Headings, important text | `font-bold` |

### Typography Rules

| Rule | Requirement |
|------|-------------|
| Line Height | Body text: 1.5, Headings: 1.2 |
| Letter Spacing | Headings: -0.025em, Body: 0 |
| Text Overflow | Use `truncate` for single line, `line-clamp-*` for multi-line |

```tsx
// ✅ Correct - Proper typography usage
<h1 className="text-2xl font-bold text-gray-800 tracking-tight">Page Title</h1>
<p className="text-base font-normal text-gray-600 leading-relaxed">Body text description</p>
<span className="text-sm font-medium text-gray-500">Label</span>

// ❌ Incorrect - Improper typography
<h1 style={{ fontSize: '24px', fontWeight: 700 }}>Page Title</h1>
<p style={{ fontSize: 14 }}>Body text</p>
```

---

## Responsive Design Rules 【Required】

### Breakpoints

| Breakpoint | Width | Device | Tailwind Prefix |
|-----------|-------|--------|----------------|
| xs | 0 - 639px | Mobile phones | - |
| sm | 640 - 767px | Large phones | `sm:` |
| md | 768 - 1023px | Tablets | `md:` |
| lg | 1024 - 1279px | Laptops | `lg:` |
| xl | 1280 - 1535px | Desktops | `xl:` |
| 2xl | 1536px+ | Large screens | `2xl:` |

### Responsive Container

| Container Type | Max Width | Padding | Usage |
|---------------|-----------|---------|-------|
| Content | 1440px | 24px | Main content area |
| Sidebar | 220px (expanded) / 64px (collapsed) | 16px | Navigation |
| Table | 100% | 16px | Data tables |

### Responsive Behavior Rules

| Component | Mobile (< 768px) | Desktop (>= 768px) |
|-----------|------------------|-------------------|
| Sidebar | Collapsed by default, Drawer mode | Expanded or icon-only |
| Header | Hamburger menu | Full navigation |
| Tables | Horizontal scroll | Full width with pagination |
| Forms | Vertical layout | Can use horizontal for simple forms |
| Cards | 1 column | 2-4 columns grid |

```tsx
// ✅ Correct - Responsive container
<div className="w-full max-w-[1440px] mx-auto px-4 md:px-6">
  {/* Content */}
</div>

// ✅ Correct - Responsive grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
  {/* Cards */}
</div>

// ✅ Correct - Responsive sidebar
<Layout.Sider
  collapsible
  collapsed={collapsed}
  breakpoint="lg"
  onBreakpoint={(broken) => broken && setCollapsed(true)}
>
  {/* Sidebar content */}
</Layout.Sider>
```

### Touch Target Size

| Rule | Minimum Size | Reason |
|------|--------------|--------|
| Buttons | 44x44px | Touch accessibility |
| Links | 44px height | Touch accessibility |
| Table rows | 48px height | Touch friendliness |

```tsx
// ✅ Correct - Touch-friendly button
<button className="min-h-[44px] min-w-[44px]">
  Touch Target
</button>

// ❌ Incorrect - Too small
<button className="h-6 w-6">
  Too Small
</button>
```

---

## Icon Usage Rules 【Required】

### Icon Library

| Library | Usage | Import |
|---------|-------|--------|
| `@ant-design/icons` | Primary icon library | `import { IconName } from '@ant-design/icons'` |
| SVG Icons | Custom icons only | Inline SVG or component |

### Icon Sizing

| Context | Size | Tailwind Class |
|---------|------|----------------|
| Inline with text | 16px / 1em | `text-base` (inherits) |
| Button icon | 16px | `text-base` |
| Card icon | 24px | `text-xl` |
| Page icon | 32px | `text-2xl` |
| Empty state icon | 48px | `text-4xl` |

### Icon Color

| Usage | Color | Tailwind Class |
|-------|-------|----------------|
| Primary action | `--color-primary` | `text-primary` |
| Secondary action | `--color-text-secondary` | `text-secondary` |
| Danger action | `--color-error` | `text-error` |
| Disabled | 40% opacity | `text-gray-400` / `opacity-40` |

### Icon Usage Rules

| Rule | Requirement |
|------|-------------|
| Spacing | 8px gap between icon and text |
| Alignment | Center icons with text vertically |
| Loading | Use `<LoadingOutlined spin />` for loading states |

```tsx
// ✅ Correct - Icon with proper sizing and color
<Button icon={<PlusOutlined className="text-base" />}>
  Add User
</Button>

// ✅ Correct - Icon in empty state
<Result
  icon={<EmptyIcon className="text-4xl text-gray-300" />}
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
--color-bg: #f0f2f5;
--color-bg-white: #ffffff;
--color-text-primary: #262626;
--color-text-secondary: #595959;

/* Dark Mode */
[data-theme='dark'] {
  --color-bg: #141414;
  --color-bg-white: #1f1f1f;
  --color-text-primary: rgba(255, 255, 255, 0.85);
  --color-text-secondary: rgba(255, 255, 255, 0.65);
}
```

### Dark Mode Best Practices

| Rule | Requirement |
|------|-------------|
| Use CSS variables | All colors should use CSS variables, not hardcoded values |
| Test both themes | Always verify UI in both light and dark modes |
| Semantic colors | Use semantic colors that adapt to theme |
| Shadows | Use `--ant-shadow-*-dark` variants for dark mode |

```tsx
// ✅ Correct - Using CSS variables
<div className="bg-[var(--color-bg-white)] text-[var(--color-text-primary)]">
  Content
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
- [ ] **Border Radius**: Button uses `rounded-lg`, card uses `rounded-xl`, avatar uses `rounded-full`
- [ ] **Shadows**: Only `shadow-sm/md/lg/xl` with CSS variables, no custom numeric values
- [ ] **Colors**: Only semantic colors (`primary`/`success`/`warning`/`error`), Tailwind default colors forbidden
- [ ] **State Colors**: Use `--color-success`/`--color-warning`/`--color-error` variables for states
- [ ] **Spacing**: Only `space-xs/sm/md/lg/xl` (8x multiples), `m-10` etc. forbidden
- [ ] **Animations**: Only `animate-fade-in/slide-up/scale-in`, custom keyframes forbidden
- [ ] **Inline Styles**: All styles must use Tailwind classes, `style={{}}` forbidden
- [ ] **Namespace**: Admin project uses `admin_*` prefix (e.g., `admin_token`, `adminApi`)
- [ ] **Button Type**: Primary buttons use gradient style, danger buttons for destructive actions
- [ ] **Table**: Use skeleton loading, always enable pagination, proper empty state
- [ ] **Form**: Use vertical layout for complex forms, proper error display
- [ ] **Typography**: Use proper font sizes (text-base for body, text-sm for captions), font-weight classes (font-medium, font-semibold, font-bold)
- [ ] **Responsive**: Use `md:`/`lg:` prefixes for responsive design, touch targets minimum 44x44px
- [ ] **Icons**: Use `@ant-design/icons`, proper sizing (text-base for inline, text-4xl for empty states)
- [ ] **Dark Mode**: Use CSS variables for colors, avoid hardcoded color values
```

---

## Code Validation Regex 【For Reference】

Use these regex patterns for code review or after generation:

```regex
# ✅ Allowed patterns
Border Radius: rounded-(lg|xl|full)
Shadow: shadow-(sm|md|lg|xl)
Color: (primary|success|warning|error)
Spacing: (space-)?(xs|sm|md|lg|xl|2xl|3xl)
Animation: animate-(fade-in|slide-up|scale-in)
Naming: (admin_)?[a-zA-Z]+

# ❌ Forbidden patterns
Border Radius: rounded-(sm|base|md|2xl)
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
// Card component - proper shadow and border-radius
<Card className="shadow-sm hover:shadow-md transition-shadow rounded-xl border-0">
  <Button className="rounded-lg">Submit</Button>
</Card>

// Avatar - using rounded-full for circular
<Avatar className="rounded-full">U</Avatar>

// Statistic card - semantic colors
<Card className="shadow-sm rounded-xl border-0">
  <Statistic
    value={1234}
    valueStyle={{ color: '#1890ff', fontWeight: 600 }}
    prefix={<ArrowUpOutlined className="text-success" />}
  />
</Card>

// Primary button - gradient background
<Button
  type="primary"
  style={{
    background: 'linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)',
    border: 'none',
  }}
>
  Submit
</Button>

// Form with vertical layout
<Form layout="vertical">
  <Form.Item
    label="Email"
    name="email"
    validateStatus={errors.email ? 'error' : ''}
    help={errors.email || ''}
    required
  >
    <Input placeholder="email@example.com" />
  </Form.Item>
</Form>

// Table with proper patterns
<Table
  loading={isLoading && <Skeleton active paragraph={{ rows: 6 }} />}
  dataSource={data}
  rowKey="id"
  pagination={{ pageSize: 10 }}
  locale={{ emptyText: <Empty description="No data" /> }}
/>
```

### ❌ Incorrect Examples

```tsx
// Card component - using forbidden radius and inline styles
<Card style={{ borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
  <Button style={{ borderRadius: 4 }}>Submit</Button>
</Card>

// Avatar - using forbidden radius
<Avatar style={{ borderRadius: '50%' }}>U</Avatar>

// Statistic card - using forbidden Tailwind colors
<Card className="rounded-xl">
  <Statistic value={1234} className="text-blue-500" />
</Card>

// Primary button - default Ant Design style
<Button type="primary">Submit</Button>

// Form - horizontal layout for complex forms
<Form layout="horizontal">
  <Form.Item label="Email">
    <Input />
  </Form.Item>
</Form>

// Table - inline loading and no pagination
<Table loading={isLoading} dataSource={data} />

// State colors - using Tailwind defaults instead of semantic
<span className="text-red-500">Error</span>
<span className="text-green-500">Success</span>
```

---

## Namespace Isolation 【Mandatory】

| Project Type | Prefix | Example |
|--------------|--------|---------|
| Admin System | `admin_*` | `admin_token`, `adminApi`, `AdminLayout` |
| ToC System | `user_*` | `user_token`, `client`, `UserLayout` |

**Forbidden**: Using `user_*` prefix in Admin project, or vice versa.

---

## Layout Pattern

```
┌──────────────────────────────────────────────────────┐
│ [Sidebar]              │ [Header with user menu]     │
│                        │                             │
│  Logo                  │  [Content Area]             │
│  ─────────────         │                             │
│  📊 Dashboard          │  Page content with          │
│  📱 Management         │  Outlet rendering           │
│  📋 Subscriptions      │                             │
│  👥 Users              │                             │
│  💰 Billing            │                             │
│  ⚙️ Settings           │                             │
│                        │                             │
└──────────────────────────────────────────────────────┘
```

### Layout Features

- **Collapsible Sidebar**: Icon-only mode when collapsed
- **Header**: Collapse button + user dropdown
- **Content Area**: Uses `Outlet` for nested routing
- **Animation**: Fade-in on page transitions

## Component Patterns

### Primary Button

```tsx
<Button
  style={{
    background: 'linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)',
    border: 'none',
  }}
>
  Primary Action
</Button>
```

### Card with Hover Effect

```tsx
<Card className="shadow-sm hover:shadow-md transition-shadow rounded-xl border-0">
  {/* Card content */}
</Card>
```

### Statistic Card

```tsx
<Card className="shadow-sm hover:shadow-md transition-shadow rounded-xl border-0">
  <div className="flex items-center justify-between">
    <div>
      <p className="text-gray-500 text-sm mb-1">Label</p>
      <Statistic value={1234} valueStyle={{ color: '#1890ff', fontWeight: 600 }} />
    </div>
    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
      <Icon className="text-xl text-blue-500" />
    </div>
  </div>
</Card>
```

### Page Layout Template

```tsx
<div className="animate-fade-in">
  <div className="flex items-center justify-between mb-6">
    <div>
      <h1 className="text-2xl font-bold text-gray-800">Page Title</h1>
      <p className="text-gray-500 mt-1">Page description</p>
    </div>
    <Button type="primary" icon={<PlusOutlined />}>Create</Button>
  </div>

  <Card className="shadow-sm rounded-xl border-0">
    {/* Search/Filter area */}
    {/* Table component */}
  </Card>
</div>
```

### Login Page Pattern

```tsx
<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50">
  <Card className="w-full max-w-md shadow-xl border-0" style={{ borderRadius: 16 }}>
    <div className="text-center mb-8">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 mb-4">
        <span className="text-white text-2xl font-bold">A</span>
      </div>
      <h1 className="text-2xl font-bold text-gray-800">System Name</h1>
      <p className="text-gray-500 mt-1">Management Platform</p>
    </div>
    {/* Form */}
  </Card>
</div>
```

## Interaction States

### Loading States

```tsx
// Table Loading
<Table loading={<Skeleton active paragraph={{ rows: 6 }} />} />

// Button Loading
<Button type="primary" loading={isSubmitting}>
  {isSubmitting ? 'Submitting...' : 'Submit'}
</Button>

// Page Loading (Skeleton)
<Skeleton active paragraph={{ rows: 8 }} />

// Inline Loading
<Spin indicator={<LoadingOutlined spin />} />
```

### Empty States

```tsx
// Empty Table
<Empty
  image={Empty.PRESENTED_IMAGE_SIMPLE}
  description={
    <span className="text-gray-500">
      No data yet. <Button type="link" onClick={handleCreate}>Create first item</Button>
    </span>
  }
/>

// Empty Card
<Card className="text-center py-12">
  <Result
    icon={<EmptyIcon className="text-4xl text-gray-300" />}
    title="No data"
    description="Get started by creating your first item"
    extra={<Button type="primary" icon={<PlusOutlined />}>Create</Button>}
  />
</Card>
```

### Error States

```tsx
// Error Boundary (Global)
class ErrorBoundary extends React.Component {
  render() {
    return (
      <Result
        status="error"
        title="Something went wrong"
        subTitle="Please refresh the page or contact support."
        extra={[
          <Button key="refresh" onClick={() => window.location.reload()}>Refresh</Button>,
          <Button key="home" onClick={() => navigate('/')}>Go Home</Button>
        ]}
      />
    )
  }
}

// API Error Message
<Alert
  message="Error"
  description={error.response?.data?.message || 'Failed to load data. Please try again.'}
  type="error"
  showIcon
  closable
/>

// Form Error
<Form.Item
  name="email"
  validateStatus="error"
  help="Please enter a valid email address"
>
  <Input />
</Form.Item>
```

### Confirmation Dialogs

```tsx
// Delete Confirmation
<Popconfirm
  title="Are you sure to delete this item?"
  description="This action cannot be undone."
  onConfirm={handleDelete}
  okText="Delete"
  cancelText="Cancel"
  okButtonProps={{ danger: true }}
>
  <Button danger icon={<DeleteOutlined />}>Delete</Button>
</Popconfirm>

// Success Toast
message.success('Operation completed successfully');

// Error Toast
message.error('Failed to complete operation. Please try again.');
```

## Responsive Design

### Breakpoints

```css
/* Tailwind default breakpoints */
/* sm: 640px  - Large phones */
/* md: 768px  - Tablets */
/* lg: 1024px - Small laptops */
/* xl: 1280px - Desktops */
/* 2xl: 1536px - Large screens */
```

### Sidebar Responsive Behavior

```tsx
// Responsive sidebar
const [collapsed, setCollapsed] = useState(false);
const { width: windowWidth } = useWindowSize();

useEffect(() => {
  if (windowWidth < 768) {
    setCollapsed(true);
  }
}, [windowWidth]);

<Layout.Sider
  collapsible
  collapsed={collapsed}
  breakpoint="lg"
  onBreakpoint={(broken) => {
    if (broken) setCollapsed(true);
  }}
>
  {/* Sidebar content */}
</Layout.Sider>
```

### Mobile Optimization

```tsx
// Drawer for mobile
{isMobile && (
  <Drawer
    placement="left"
    onClose={() => setCollapsed(false)}
    open={!collapsed}
    width={220}
  >
    <Menu mode="inline" items={menuItems} />
  </Drawer>
)}
```

## Accessibility

### Keyboard Navigation

```tsx
// Focus trap in modals
<Modal
  focusTriggerAfterClose={false}
>
  <button autoFocus>First focusable element</button>
</Modal>

// Skip link
<a href="#main-content" className="skip-link">
  Skip to main content
</a>

// Keyboard shortcuts
useEffect(() => {
  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && isModalOpen) {
      handleCloseModal();
    }
  };
  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, [isModalOpen]);
```

### ARIA Guidelines

```tsx
// Button with loading
<Button
  loading={isLoading}
  aria-label={isLoading ? 'Submitting form' : 'Submit form'}
>
  Submit
</Button>

// Table with pagination
<table aria-label="User data table">
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Email</th>
    </tr>
  </thead>
</table>

// Form validation
<Form.Item
  validateStatus={errors.name ? 'error' : ''}
  help={errors.name || ''}
  aria-describedby="name-help"
>
  <Input aria-describedby="name-help" />
</Form.Item>
```

### Color Contrast

```css
/* Ensure WCAG AA compliance (4.5:1 for normal text, 3:1 for large text) */
.text-primary { color: #1890ff; }        /* On white: 4.4:1 - Use darker shade */
.text-primary-dark { color: #096dd9; }   /* On white: 5.2:1 - Pass */
.text-white { color: #ffffff; }         /* On primary: 5.2:1 - Pass */
```

## Performance Guidelines

### Code Splitting

```tsx
// Route-based splitting
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Users = React.lazy(() => import('./pages/Users'));
const Settings = React.lazy(() => import('./pages/Settings'));

<Suspense fallback={<Skeleton active />}>
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/users" element={<Users />} />
  </Routes>
</Suspense>
```

### Image Optimization

```tsx
// Use responsive images
<img
  srcSet={`/img-320w.jpg 320w, /img-640w.jpg 640w, /img-960w.jpg 960w`}
  sizes="(max-width: 640px) 320px, (max-width: 960px) 640px, 960px"
  src="/img-640w.jpg"
  alt="Description"
  loading="lazy"
/>

// Icon optimization - Use inline SVG for small icons
const Icon = ({ name }) => <SVGIcon name={name} className="w-4 h-4" />;
```

### Memoization

```tsx
// React.memo for expensive components
const DataTable = React.memo(({ data, columns }) => {
  return <Table dataSource={data} columns={columns} />;
});

// useMemo for computed values
const filteredData = useMemo(() => {
  return data.filter(item => item.status === 'active');
}, [data]);

// useCallback for callbacks
const handleSort = useCallback((key) => {
  setSortKey(key);
}, []);
```

### Bundle Optimization

```typescript
// vite.config.ts
export default defineConfig({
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
});
```

## API Client Pattern

```typescript
// utils/index.ts
import axios from 'axios'

const adminApi = axios.create({
  baseURL: import.meta.env.VITE_ADMIN_API_BASE_URL || '/api/admin',
  timeout: 30000,
})

// Request interceptor - Add Bearer token
adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor - Handle 401
adminApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_user')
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
  const token = localStorage.getItem('admin_token')
  const user = localStorage.getItem('admin_user')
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
    <ConfigProvider locale={zhCN} theme={{ token: { colorPrimary: '#1890ff' } }}>
      <AntApp>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route path="admin/dashboard" element={<Dashboard />} />
              <Route path="admin/*" element={<AdminRoutes />} />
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
        primary: { DEFAULT: '#1890ff', dark: '#096dd9', light: '#40a9ff' },
        success: '#52c41a',
        warning: '#faad14',
        error: '#f5222d',
        bg: { DEFAULT: '#f0f2f5', white: '#ffffff' },
        text: { primary: '#262626', secondary: '#595959', tertiary: '#8c8c8c' },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
```

## Project Structure

```
admin-frontend-template/
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.app.json
├── index.html
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── components/
    │   └── Layout.tsx
    ├── pages/
    │   ├── Auth/
    │   │   ├── Login.tsx
    │   │   └── Register.tsx
    │   └── Shared/
    ├── stores/
    │   ├── authStore.ts
    │   └── appStore.ts
    ├── utils/
    │   └── index.ts
    └── types/
        └── index.ts
```

## How to Use This Skill

### Creating a New Admin Page

1. Create page component in `src/pages/{Module}/`
2. Use the page layout pattern with title + description header
3. Use Card with `shadow-sm rounded-xl border-0` for containers
4. Apply `animate-fade-in` for page transitions
5. Import API functions from `@/utils` and state from stores:

```tsx
// Example: src/pages/Users/index.tsx
import { Card, Table, Button, Space, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/utils';
import { useUserStore } from '@/stores';

export const UsersPage = () => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: () => adminApi.get('/users'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.delete(`/users/${id}`),
    onSuccess: () => {
      message.success('User deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Users</h1>
          <p className="text-gray-500 mt-1">Manage system users</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />}>Add User</Button>
      </div>

      <Card className="shadow-sm rounded-xl border-0">
        <Table
          loading={isLoading}
          dataSource={data?.data}
          rowKey="id"
          columns={[
            { title: 'Name', dataIndex: 'name' },
            { title: 'Email', dataIndex: 'email' },
            {
              title: 'Actions',
              render: (_, record) => (
                <Space>
                  <Button size="small">Edit</Button>
                  <Button
                    size="small"
                    danger
                    onClick={() => deleteMutation.mutate(record.id)}
                  >
                    Delete
                  </Button>
                </Space>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
};
```

### Adding New API Endpoints

1. Add API function to `src/utils/index.ts`
2. Follow existing Axios pattern with interceptors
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

// src/utils/index.ts
export const userApi = {
  list: (params: { page: number; pageSize: number }) =>
    adminApi.get<PaginatedResponse<User>>('/users', { params }),

  get: (id: string) =>
    adminApi.get<ApiResponse<User>>(`/users/${id}`),

  create: (data: CreateUserDto) =>
    adminApi.post<ApiResponse<User>>('/users', data),

  update: (id: string, data: UpdateUserDto) =>
    adminApi.put<ApiResponse<User>>(`/users/${id}`, data),

  delete: (id: string) =>
    adminApi.delete(`/users/${id}`),
};
```

### Styling Guidelines

1. Use Tailwind utility classes for layout/spacing
2. Follow the color palette from `tailwind.config.js`
3. Use `shadow-sm hover:shadow-md transition-shadow` for cards
4. Use `rounded-xl border-0` for card styling
5. Follow 8px spacing rhythm

## Troubleshooting

### Common Issues

**1. Ant Design styles not applied**
```tsx
// Ensure ConfigProvider is wrapping the app
<ConfigProvider theme={{ token: { colorPrimary: '#1890ff' } }}>
  <App />
</ConfigProvider>
```

**2. React Query not refetching**
```tsx
// Use queryClient.invalidateQueries after mutations
const queryClient = useQueryClient();
queryClient.invalidateQueries({ queryKey: ['your-query-key'] });
```

**3. Sidebar state not persisted**
```tsx
// Use localStorage to persist collapsed state
const [collapsed, setCollapsed] = useState(() => {
  return localStorage.getItem('sidebar_collapsed') === 'true';
});

useEffect(() => {
  localStorage.setItem('sidebar_collapsed', String(collapsed));
}, [collapsed]);
```

**4. TypeScript errors with Ant Design**
```tsx
// Use type assertion when needed
import type { TableProps } from 'antd';

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name' },
];
```

**5. Build too large**
```bash
# Analyze bundle size
npm run build -- --analyze

# Check in vite.config.ts
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        vendor: ['react', 'react-dom'],
      },
    },
  },
}
```

## Template Location

```
.codebuddy/skills/admin-frontend-dev/assets/admin-frontend-template/
```
