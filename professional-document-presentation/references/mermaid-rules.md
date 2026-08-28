# Mermaid Rules

## Flowchart

Use when the dominant concept is a process or workflow.

Examples:

- business process
- approval flow
- system processing
- data flow

## State Diagram

Use when the dominant concept is lifecycle/state transition.

Examples:

- project lifecycle
- case lifecycle
- order lifecycle
- approval states

## Sequence Diagram

Use when the dominant concept is interaction between actors/systems.

Examples:

- API interaction
- external system integration
- multi-role approval
- request/response

## Selection Rule

Ask:

1. Is there an ordered process? → flowchart.
2. Is there a set of states and transitions? → stateDiagram-v2.
3. Are multiple actors/systems interacting? → sequenceDiagram.
4. Otherwise prefer text/table.

## Fidelity

Diagrams must only represent information supported by the source.

Do not invent:

- actors
- states
- transitions
- conditions
- APIs
- systems

## Readability

- keep labels concise
- avoid unnecessary branches
- avoid giant diagrams
- split unrelated processes
- wrap diagrams in a scrollable container
