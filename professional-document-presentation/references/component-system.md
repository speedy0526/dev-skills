# Component System

## Document Header

Purpose: establish document identity.

Structure:

    H1
    subtitle / type / version

Use once.

## Section Heading

Use H2/H3/H4 according to semantic hierarchy.

Never choose heading level for appearance alone.

## Paragraph

Default narrative component.

Prefer short paragraphs and meaningful lists over walls of text.

## Table

Use for repeated attributes, comparison, permissions, fields, scope,
configuration, and acceptance criteria.

Do not use tables for ordinary narrative.

## Highlight Box

Meaning: key decision or important business/system rule.

Visual concept:

- muted surface
- primary-colored left border
- modest padding
- small radius

## Warning Box

Meaning: risk, limitation, exception, or manual confirmation.

Visual concept:

- pale warning background
- warning-colored left border

## Success Box

Meaning: confirmed positive outcome.

Visual concept:

- pale success background
- success-colored left border

## Badge

Meaning: compact categorical metadata.

Examples:

- status
- priority
- type
- risk
- version

Keep labels short.

## Inline Code

Use for identifiers, field names, paths, and short commands.

## Code Block

Use for actual code/configuration.

Always preserve readability and allow horizontal scrolling.

## Diff

Use only for explicit changes.

- addition: pale green background
- removal: pale red background + strike-through

## Mermaid Container

Every diagram should be wrapped in a bordered surface with padding and
horizontal overflow protection.

## Footer

Weak visual emphasis. Used as the document boundary, not as a CTA.
