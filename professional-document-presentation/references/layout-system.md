# Layout System

## Shell

Default structure:

    Navigation | Reading Area

Desktop:

- sidebar width: 260px
- content max-width: 1100px
- content padding: approximately 3rem vertical / 4rem horizontal
- sticky or fixed navigation

Mobile:

- sidebar becomes static/top navigation
- main content margin-left becomes zero
- content padding is reduced

Breakpoint:

`900px`

## Navigation

Contains:

1. document identity
2. version/type metadata
3. generated H2/H3/H4 TOC
4. active section

Navigation is a content index, not an application menu.

## Reading Area

Keep prose width constrained.

Allow wider content to overflow horizontally rather than shrinking it
until unreadable.

## Vertical Rhythm

Recommended:

- H2 top margin: ~3rem
- H3 top margin: ~2rem
- H4 top margin: ~1.5rem

Maintain:

Section gap > component gap > paragraph gap > inline gap

## Responsive

At widths below 900px:

- no persistent 260px sidebar
- content occupies full width
- tables and diagrams may scroll horizontally
- heading hierarchy remains unchanged

## Anti-patterns

Avoid:

- dashboard shells
- card-per-section
- unlimited prose width
- deep navigation
- decorative hero sections
