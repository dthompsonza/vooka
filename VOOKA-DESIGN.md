# VOOKA Design and Product Specification

This index and its linked documents form VOOKA's source of truth. Together they contain the product, design, technical, and privacy requirements needed to rebuild the application.

## Product overview

- **Name:** VOOKA
- **Tagline:** “Replenish your self”
- **Purpose:** Help people discover nearby massage-provider profiles.
- **Initial scope:** Location-based discovery, manual browsing, user accounts and therapist profiles, reviews, and required legal/privacy pages.

## Specification documents

- [Product specification](VOOKA-PRODUCT.md): product scope, navigation, signup, accounts, provider profiles, and product decisions.
- [Experience and visual design](VOOKA-UX.md): visual system, responsive layout, profile graphics, hours, and UX decisions.
- [Technical architecture and operations](VOOKA-TECHNICAL.md): client, APIs, data/auth, hosting, deployment, and operational decisions.
- [Node generation and selection](VOOKA-NODES.md): shared bounding box, deterministic 5 km grid generation, stable node IDs, and radius-based selection.
- [Privacy, consent, and legal requirements](VOOKA-PRIVACY.md): POPIA, consent, personal-data handling, and legal review.

## Change and approval process

The repository-level Copilot instructions in `.github/copilot-instructions.md` require confirmation before application-code changes. Keep this index and the linked documents current as one rebuildable specification.

1. Before implementing a requested change, update the relevant specification document with the proposed behavior/design decision; update this index if its overview or links change.
2. Show the user the documented change and wait for confirmation.
3. Do not change application code until the user confirms the documented change.
4. After implementation, update the relevant specification document if the result differs from the approved plan.
5. Keep detailed requirements in the focused documents linked above; keep this file as the concise entry point.
