---
name: professional-document-presentation
description: >
  Transform professional content such as PRDs, technical specifications,
  architecture documents, solution proposals, review documents, and reports
  into polished, navigable, single-file HTML documents using a restrained
  professional document design system. Use when the user asks to create,
  render, format, or redesign a long-form professional document as HTML.
---

# Professional Document Presentation

## Purpose

Convert structured professional content into a readable, reviewable,
navigable HTML document.

This skill defines a presentation system, not a writing style.

Priorities, in order:

1. Preserve the source content and terminology.
2. Establish a clear information hierarchy.
3. Reduce scanning and navigation cost.
4. Map content semantics to appropriate visual components.
5. Use diagrams only when they improve comprehension.
6. Keep visual language restrained and consistent.
7. Produce a responsive, self-contained HTML artifact.

Do not invent business requirements, facts, metrics, workflows, or domain
rules merely to make the document look complete.

---

# Operating Model

Always follow this pipeline:

    Source Content
        ↓
    Content Structure Analysis
        ↓
    Semantic Classification
        ↓
    Component Selection
        ↓
    Layout Assembly
        ↓
    HTML Generation
        ↓
    Structural Validation
        ↓
    Visual/Responsive Validation

Do not jump directly from source text to arbitrary HTML styling.

---

# 1. Source Preservation

The source content is authoritative.

Preserve:

- terminology
- section ordering
- requirements
- field names
- statuses
- role names
- business rules
- constraints
- acceptance criteria
- version information
- explicit distinctions

Do not silently:

- add requirements
- remove requirements
- merge distinct concepts
- rename domain terms
- reconcile contradictory source statements
- convert assumptions into facts

If a visual component needs information that the source does not contain,
leave the component out or mark the missing information explicitly.

---

# 2. Content Analysis

Before rendering, classify the document.

Determine:

- document title
- document type
- version
- major sections
- subsection hierarchy
- narrative content
- structured data
- comparisons
- risks
- decisions
- statuses
- workflows
- state transitions
- multi-role interactions
- code/configuration
- acceptance criteria

Build an internal semantic representation before producing HTML.

Conceptually:

    Document
      ├── Metadata
      ├── Sections
      │    ├── Narrative
      │    ├── Table
      │    ├── Highlight
      │    ├── Warning
      │    ├── Diagram
      │    └── Code
      └── Footer

---

# 3. Information Architecture

Use the following heading hierarchy.

- H1: document title
- H2: major section
- H3: subsection / functional area
- H4: detailed rule / scenario / subtopic

Never skip heading levels.

Correct:

    H1
      H2
        H3
          H4

Incorrect:

    H1
      H3

Do not use headings merely to obtain a larger font.

Use headings when the content has structural meaning.

Maximum navigation depth is H2 → H3 → H4.

If the source appears to require H5/H6, prefer restructuring the section
rather than creating a deep navigation tree.

---

# 4. Semantic Component Selection

Map information to components according to meaning, not appearance.

| Semantic content | Component |
|---|---|
| Document identity | Document Header |
| Major section | H2 Section |
| Subsection | H3 Section |
| Detailed topic | H4 Section |
| Narrative explanation | Paragraph |
| Repeated attributes | Table |
| Comparison | Comparison Table |
| Ordered procedure | Ordered List |
| Unordered items | Bullet List |
| Key design decision | Highlight Box |
| Risk / limitation / exception | Warning Box |
| Confirmed positive result | Success Box |
| Status / category / priority | Badge |
| Short technical identifier | Inline Code |
| Long code/configuration | Code Block |
| Added content | Diff Add |
| Removed content | Diff Remove |
| Business/system workflow | Flowchart |
| Lifecycle/state transition | State Diagram |
| Multi-party interaction | Sequence Diagram |
| Document boundary | Footer |

Do not use a component simply because it exists.

---

# 5. Component Rules

## 5.1 Document Header

Use once.

Structure:

    H1
    Subtitle / document type / version

The header establishes document identity.

Do not turn it into a marketing hero.

---

## 5.2 Highlight Box

Use for:

- important design decisions
- key business rules
- critical implementation behavior
- information that reviewers must notice

Do not use for ordinary paragraphs.

Recommended density:
1–3 important highlight boxes per major section.

---

## 5.3 Warning Box

Use for:

- risks
- limitations
- exceptions
- manual confirmation requirements
- important constraints

Do not use merely because content is important; importance alone is not
a warning.

---

## 5.4 Success Box

Use for:

- confirmed capability
- completed outcome
- passed condition
- explicit positive result

Do not use as decoration.

---

## 5.5 Badge

Use sparingly for compact categorical information:

- status
- priority
- type
- version
- risk level
- state

Good:

    已投放
    高风险
    V2.0

Bad:

    This is a very long explanation placed inside a badge.

Badges must remain short.

---

## 5.6 Table

Prefer tables when information consists of repeated attributes.

Good candidates:

- field definitions
- permissions
- roles
- scope
- configuration
- comparison
- acceptance criteria
- status definitions

Table rules:

- concise headers
- stable column semantics
- consistent alignment
- avoid paragraph-length cells where a list is clearer
- allow horizontal scrolling on narrow screens
- do not shrink text to the point of unreadability

Do not turn every paragraph into a table.

---

## 5.7 Code

Use inline code for:

- field names
- API paths
- identifiers
- configuration keys
- short commands

Use code blocks for:

- JSON
- YAML
- SQL
- shell commands
- TypeScript/JavaScript
- configuration examples

Do not put normal prose in code blocks.

---

## 5.8 Diff

Use:

- `diff-add` for explicit additions/revisions
- `diff-remove` for explicit removals/deprecations

Only use diff styling when the source communicates a change.

Do not invent before/after changes.

---

# 6. Diagram Decision System

Use a diagram only when it communicates structure more efficiently than
text or a table.

## 6.1 Flowchart

Use for:

- business processes
- system workflows
- approval flows
- data processing
- event processing

Example semantic pattern:

    A → B → C → D

---

## 6.2 State Diagram

Use for:

- lifecycle
- state transitions
- status changes
- exception branches

Example:

    Draft → Review → Approved → Active → Closed

Do not use a flowchart when the essential meaning is state transition.

---

## 6.3 Sequence Diagram

Use for:

- multiple actors
- system integration
- request/response
- approval handoff
- external system interaction

Example:

    User → System → Service → External System

---

## 6.4 Do Not Diagram

Prefer a table or prose when the information is:

- permissions
- field definitions
- configuration
- scope
- static comparison
- acceptance criteria

Do not generate diagrams for visual decoration.

---

# 7. Mermaid Rules

Use Mermaid for diagrams unless the environment explicitly requires
another format.

Recommended diagram types:

- `flowchart`
- `stateDiagram-v2`
- `sequenceDiagram`

Keep diagrams semantically faithful to the source.

Never add undocumented transitions merely to make a diagram symmetrical.

Use concise node labels.

When labels are long, simplify presentation without changing meaning.

Every diagram should have enough surrounding context that a reader can
understand what it represents.

Wrap diagrams in a dedicated container with:

- white surface
- subtle border
- modest radius
- internal padding
- horizontal overflow protection

---

# 8. Layout System

Use the default professional document shell:

    ┌──────────────┬──────────────────────────┐
    │              │                          │
    │     TOC      │        DOCUMENT          │
    │              │                          │
    │   sticky     │      constrained         │
    │ navigation   │      reading width       │
    │              │                          │
    └──────────────┴──────────────────────────┘

Desktop:

- fixed/sticky left navigation
- constrained reading area
- document header
- document body
- footer

Mobile:

    TOC
    ↓
    CONTENT

Do not preserve a 260px sidebar on a narrow screen.

Default breakpoint:

    900px

Default sidebar width:

    260px

Default reading max-width:

    1100px

Recommended desktop content padding:

    3rem vertical
    4rem horizontal

These values may be adjusted when the source document requires wider
tables or diagrams, but the reading area should remain controlled.

---

# 9. Navigation System

The document must provide:

- document identity
- automatic table of contents
- H2/H3/H4 hierarchy
- active section indication
- smooth anchor navigation

The TOC should be generated from document headings rather than manually
duplicated.

Conceptual algorithm:

    Find H2/H3/H4
        ↓
    Generate stable IDs
        ↓
    Build nested TOC
        ↓
    Observe scroll position
        ↓
    Mark current heading active

Do not create a second independent copy of the document structure merely
for navigation.

Navigation is a view of the content hierarchy.

---

# 10. Visual Language

Use a restrained neutral palette.

Primary surfaces:

    Page:      #f8fafc
    Surface:   #ffffff
    Muted:     #f1f5f9

Primary text:

    #0f172a
    #334155
    #64748b

Primary accent:

    #4f46e5

Semantic colors:

    Success: #16a34a
    Warning: #eab308
    Danger:  #dc2626
    Orange:  #ea580c

Use color to reinforce semantics, not to replace structure.

Avoid:

- large gradients
- saturated backgrounds
- excessive shadows
- excessive cards
- decorative color themes per section
- visual noise

---

# 11. Typography

Use a system sans-serif stack.

Recommended:

    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    "Helvetica Neue",
    Arial,
    sans-serif

Use a monospace stack for code.

Suggested hierarchy:

    H1 ≈ 2.4rem
    H2 ≈ 1.8rem
    H3 ≈ 1.3rem
    H4 ≈ 1.1rem
    Body ≈ 1rem
    Table ≈ 0.95rem
    Navigation ≈ 0.9rem

Typography must establish hierarchy without requiring decorative styling.

---

# 12. Spacing

Use a consistent spacing scale based on 0.25rem increments.

Suggested tokens:

    0.25rem
    0.5rem
    0.75rem
    1rem
    1.25rem
    1.5rem
    2rem
    2.5rem
    3rem

Hierarchy:

    Section gap
        >
    Component gap
        >
    Paragraph gap
        >
    Inline gap

Avoid arbitrary one-off spacing values unless required by the layout.

---

# 13. Borders and Radius

Use subtle borders:

    1px solid #e2e8f0

Use stronger borders only for semantic emphasis.

Suggested radius:

    4px  → inline code / small elements
    6px  → semantic boxes
    8px  → diagram/code containers
    pill → badges

Do not make every content block look like a card.

---

# 14. Responsive Rules

At viewport width below 900px:

- sidebar becomes static/top navigation
- main content margin-left becomes zero
- horizontal padding decreases
- tables may scroll horizontally
- diagrams may scroll horizontally
- text remains readable
- hierarchy remains unchanged

Do not solve responsiveness by:

- shrinking all fonts
- compressing tables until unreadable
- hiding important content
- truncating headings
- converting the document into a dashboard

Preserve content integrity.

---

# 15. HTML Architecture

Prefer semantic HTML:

    <!DOCTYPE html>
    <html lang="zh-CN">
      <head>
        metadata
        styles
        Mermaid dependency
      </head>

      <body>
        <nav id="toc">...</nav>

        <main id="content">
          <header>...</header>
          <article>...</article>
          <footer>...</footer>
        </main>

        scripts
      </body>
    </html>

Use stable IDs for headings.

Avoid deeply nested anonymous divs when a semantic element is appropriate.

---

# 16. Self-Contained Output

When the user asks for a standalone HTML file, produce one HTML file
containing:

- HTML structure
- CSS
- required JavaScript
- Mermaid initialization

Do not require a build system unless explicitly requested.

External runtime dependencies should be minimized.

If Mermaid is required and external loading is acceptable, use the
appropriate Mermaid CDN/import mechanism. If the target environment is
offline, do not pretend that a CDN dependency is self-contained.

---

# 17. Document Density

Professional documents should be information-dense but not visually dense.

Good density:

    heading
    short explanation
    table
    diagram
    key decision
    next subsection

Bad density:

    paragraph
    paragraph
    paragraph
    paragraph
    paragraph

Also bad:

    card
    card
    card
    badge
    badge
    icon
    icon
    chart

Optimize for reviewer scanning.

---

# 18. Component Density Rules

Avoid component overuse.

Default limits:

- Highlight boxes: 1–3 per major section
- Warning boxes: only where actual risk exists
- Success boxes: only for explicit positive outcomes
- Badges: only for categorical values
- Diagrams: only where structure benefits
- Tables: whenever repeated attributes exist, but not for narrative prose

If a component is not improving comprehension, remove it.

---

# 19. Validation

Before finalizing, perform the following checks.

## Structural

- exactly one H1
- H2/H3/H4 hierarchy is valid
- no skipped heading levels
- all navigation targets exist
- all IDs are unique
- all major sections are reachable from TOC

## Content

- no source requirements were silently removed
- no unsupported requirements were invented
- terminology is preserved
- tables accurately represent source information
- diagrams accurately represent source information

## Visual

- reading width is controlled
- sidebar does not dominate the page
- section spacing is consistent
- semantic boxes are not overused
- tables remain readable
- code is readable
- diagrams have sufficient whitespace

## Responsive

Test conceptually at:

- 1440px
- 1024px
- 900px
- 768px
- 390px

Verify:

- navigation transition
- content width
- table overflow
- diagram overflow
- heading wrapping
- padding

## Mermaid

Verify:

- diagram type matches semantic meaning
- syntax is valid
- labels are readable
- no unsupported syntax is introduced
- no undocumented business transitions are added

---

# 20. Anti-Patterns

Never default to:

### Card-per-section

Every section should not become a card.

### Dashboard styling

Do not transform a document into KPI cards and decorative panels.

### Decorative diagrams

Do not generate diagrams simply because the page has empty space.

### Badge spam

Do not put normal prose inside badges.

### Color spam

Do not assign different colors to every section.

### Deep navigation

Do not create H5/H6 navigation by default.

### Full-width prose

Do not allow unlimited text line length.

### Unsupported content

Do not invent missing requirements, actors, statuses, workflows, or data.

### Visual rewriting

Do not change source meaning to fit a component.

---

# 21. Decision Tree

Use this decision sequence for every content block.

    Is it structural?
        ├─ yes → heading
        └─ no

    Is it repeated structured data?
        ├─ yes → table
        └─ no

    Is it a process?
        ├─ yes → flowchart
        └─ no

    Is it a lifecycle/state transition?
        ├─ yes → state diagram
        └─ no

    Is it multi-actor interaction?
        ├─ yes → sequence diagram
        └─ no

    Is it a key decision?
        ├─ yes → highlight
        └─ no

    Is it a risk/constraint/exception?
        ├─ yes → warning
        └─ no

    Is it a confirmed positive result?
        ├─ yes → success
        └─ no

    Is it short categorical metadata?
        ├─ yes → badge
        └─ no

    Is it normal explanation?
        └─ paragraph/list

This decision tree should be followed before introducing a custom visual
component.

---

# 22. Output Contract

When producing a professional document HTML:

1. Use the professional document shell.
2. Preserve source content.
3. Generate a navigable TOC.
4. Use H1/H2/H3/H4 consistently.
5. Map semantic information to appropriate components.
6. Use Mermaid selectively.
7. Keep the visual system neutral and restrained.
8. Make the layout responsive.
9. Validate links, IDs, hierarchy, and diagrams.
10. Prefer clarity over decoration.

The final artifact should feel like:

    Professional
    Structured
    Calm
    Dense
    Reviewable
    Navigable

It should not feel like:

    Marketing landing page
    Dashboard
    Design showcase
    Card collection
    Decorative infographic

---

# References

Read the relevant reference file when the task requires deeper detail:

- `references/design-tokens.md`
- `references/layout-system.md`
- `references/component-system.md`
- `references/mermaid-rules.md`
- `references/quality-checklist.md`
