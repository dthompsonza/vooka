# VOOKA Design and Product Specification

This document is the source of truth for the VOOKA application. It must contain
enough product, visual, responsive, and technical detail to rebuild the
application from scratch. Keep it current whenever a requested change is
proposed.

## Change and approval process

The repository-level Copilot instructions in `.github/copilot-instructions.md`
will tell coding agents to treat this document as the source of truth and
require user confirmation before implementation. This file remains the durable,
rebuildable product and design specification; the Copilot instructions file
contains only the concise workflow rule and a reference here.

1. Before implementing any requested addition, modification, or deletion,
   update this document to describe the proposed change and its relevant design
   or behavior decisions.
2. Show the user the documented change and ask for confirmation.
3. Do not change application code until the user confirms the documented
   change. If the user does not confirm, do not implement it.
4. After implementation, update this document if the actual result or any
   necessary decision differs from what was approved.
5. Keep this specification in the project root and use it to reconstruct the
   app without relying on chat history.

## Product overview

- **Name:** VOOKA
- **Tagline:** “find stuff around you...”
- **Purpose:** A web app for finding things around the user’s location. The
  About page should explain that the app uses GPS to find nearby things.
- **Initial scope:** A location-based home page that discovers nearby nodes
  and listings through the backend API, plus an About page. Login/signup is a
  mock link only; real authentication is outside this scope.
- **Home page:** Use the device's current location as the initial search
  location. Let users search for a place by partial name, choose a map
  location, and adjust the search radius. Show nearby categories, listings,
  and listing details according to the NodeService flow below.

## Visual design

- Use HTML5 and Google Material Design, with a purple theme.
- Make the design responsive and suitable for phones, tablets, laptops, and
  desktop screens.
- Each listing is an image-led tile with its display text placed over the
  image. Tiles have no padding or gaps between them.
- Select a dark title color for light image backgrounds and a light title color
  for dark image backgrounds, so overlaid text remains legible.
- Display categories as full-width colored bars on small screens and within a
  centered 800px-wide area on larger screens. Each category has a distinct
  solid background, bold left-aligned name, and right-aligned listing count.
- Expanding a category inserts its listings underneath the category bar.
- Keep the presentation focused on listing images and overlaid text; show
  additional information on a separate listing-detail view.

## Responsive layout and image constraints

- **Phones:** Show two listing tiles per row.
- **Tablets:** Show three or four tiles per row, depending on available width.
- **Larger screens (laptops/desktops):** Show up to six tiles per row.
- The listing content area is centered and no wider than 800 CSS pixels on any
  viewport. Tiles have no padding or spacing between them.
- Preserve a fluid grid at intermediate widths and size images to fill their
  tiles without overflow. Exact breakpoints are an implementation decision.

## Navigation and pages

- Provide a home/listing page and an About page.
- Show VOOKA and its tagline in the app header/branding.
- Include a mock Login/Signup link; it does not need to authenticate or submit
  data.
- On smaller screens, use a burger menu for navigation.
- On larger viewports, show a fully named “Menu” control rather than only the
  burger icon.
- The About page should explain that VOOKA helps users find things around them
  using GPS. Do not imply that actual GPS access is implemented unless it is
  added and approved later.
- Home intro: “Find something around you” with the supporting line “Explore
  services, opportunities, and finds close to home.”
- About copy: VOOKA is designed to help people discover local services,
  opportunities, and useful finds nearby; GPS can show things around their
  location. Explicitly note that the preview uses sample listings and does not
  access device location yet.

## Technical direction

- App location: `D:\Source\vooka\source\vooka-ui`.
- Use Angular 22.2.4, the latest stable release available when implementation
  begins.
- Use HTML5.
- Use Angular Material 22.2.6 (Google Material Design implementation) and its
  Deep Purple/Amber theme.
- Use Angular standalone components, Angular Router for the Home and About
  pages, and SCSS.
- Use Roboto typography, Deep Purple `#512da8` header theming, and a light
  lavender-tinted page background.
- Keep the initial implementation simple and easy to extend with additional
  features later.

## Proposed client NodeService design

- The Angular client will have a `NodeService` responsible for finding nearby
  nodes, determining a node's supernode, and retrieving node, listing, and
  item data from the backend. The home view controls presentation and invokes
  these operations as the user interacts with the UI.
- A node has a unique integer `NodeID` and a `NodeLoc` GPS location represented
  in decimal degrees. Other node fields are deferred until specified.
- On the home page, initialize `searchLocation` from the client's current
  location. If it cannot be determined, show “Unable to determine current
  location” and do not display listing data.
- Provide a location textbox and search button for partial place-name searches,
  plus a map that supports zooming and dropping a pin. A selected search result
  or dropped pin sets `searchLocation`. The geocoding/map provider is not yet
  specified. All GPS locations, including search points and node locations,
  use decimal degrees.
- The nearby-node lookup takes `searchLocation` and a radius in kilometers.
  The default radius is 20 km; the user may choose 5–100 km. Return matching
  nodes sorted from nearest to farthest. The exact backend route and
  request/response shape are not yet defined.
- Node spacing is approximately 10 km. Supernodes are spaced approximately
  100 km apart; each supernode is custodian of the nodes in its 100 km square
  area, extending rightward to the next supernode and downward to the next
  supernode row. `NodeService` determines the supernode for a node. The exact
  grid origin, projection, edge rules, and ID calculation remain API/design
  decisions.
- To find listings, inspect at most the four nearest nodes, in nearest-first
  order. Request node data from `/nodes/{NodeID}`. A 404 means that node has no
  listing data; stop at the nearest node with data and use its categories and
  counts. If all four return 404, request `/supernodes/{SuperNodeID}`. A
  supernode with data returns the IDs of nodes in its area that have data; a
  404 means the area has no listings. Use populated IDs to identify relevant
  nodes within the selected search radius and continue from the nearest
  candidate. Do not treat network or server errors as an empty result.
- When no listings are found, show “No listings in your area” and a “Create
  Listing” button with the supporting message “Be the first to create a
  listing here”. The listing-creation flow is not yet specified.
- Render the selected node's categories as distinct solid-color bars with a
  bold, left-aligned category name and a right-aligned listing count. Each bar
  spans the screen on small devices and is centered/pinned to a maximum width
  of 800px on larger screens. Expanding a category requests
  `/nodes/{NodeID}/{category-name}/0`; category names in URLs are URL-safe.
- Show category listings in a zero-gap image grid: two items per row on phones,
  three or four on tablets, and up to six on desktops. The content area is no
  wider than 800px. Overlay each item's display text on its image. Selecting an
  item requests `/items/{ItemID}` and opens a detail view with additional item
  information; the detail fields are not yet specified.
- Listings are requested over HTTPS using
  `/nodes/{NodeID}/{category}/{page}`. Page `0` is the first page. The caller
  supplies the category and page. Each listing includes an image and display
  text to overlay on it. The item detail route is `/items/{ItemID}`.
- Node, supernode, category, listing, and item response schemas, pagination
  behavior beyond the first page, and the backend base URL remain open
  API-contract decisions.

## Backend database decision

- Use Supabase Database, a managed PostgreSQL database, as the backend store
  for node and listing data.
- Enable PostGIS for indexed geographic queries such as finding nodes within a
  radius. All application GPS locations use decimal degrees.
- The database is accessed by the backend HTTPS API; the client uses the API
  rather than connecting directly to the database.
- Start with Supabase's Free plan for evaluation. Free-tier inactivity pauses
  and production pricing/hosting remain deployment considerations; the final
  production plan is not yet decided.
- The initial table count and exact schema remain open until node categories
  and listing data are specified.

## HTTP caching decision

- Use Cloudflare edge caching for cacheable, public API `GET` responses, with a
  30-minute shared cache lifetime.
- Do not place authenticated or user-specific responses in a shared cache.
- Node detail and node/category/page listing requests can be keyed by their
  request URLs. Nearby-node requests only share entries when their location
  and radius inputs match; any location bucketing strategy remains undecided.
- Choose the specific Cloudflare cache configuration based on the eventual
  API hosting setup. If the API is implemented as a Cloudflare Worker, use
  Workers Cache.

## Authentication decision

- Use Supabase Auth for client sign-in, starting with Google as the enabled
  identity provider. Other Supabase-supported identity providers may be added
  later without changing the general account model.
- Assign each application account a stable internal UUID `accountId`. Store
  the authentication provider and provider subject/user ID as the external
  identity mapping for that account.
- Treat email address and optional phone number as profile/contact fields, not
  as account identifiers. Do not rely on email alone to link identities.
- The backend validates Supabase-issued authentication tokens when handling
  authenticated API requests. Public node/listing responses remain distinct
  from user-specific authenticated data.
- Supabase Free is the initial evaluation tier; production tier selection and
  any future identity-provider migration plan remain open.

## Backend environments and deployment

- Maintain two hosted environments: a shared Supabase Dev project and a
  separate Supabase Production project. Local application development uses the
  shared Dev project by default; a separate local Supabase stack is not
  required for the initial workflow.
- Keep backend service changes in source control. Use Supabase SQL migrations
  for database schema and policy changes, `supabase/config.toml` for supported
  project configuration, and versioned Edge Function code if Edge Functions
  are used. Keep development seed data separate from production data.
- Validate backend migrations and changes before deployment. A GitHub Actions
  pipeline deploys approved changes to Dev first, then promotes the same
  reviewed commit to Production after Dev validation and a manual approval
  gate.
- Maintain separate project references and secrets for Dev and Production.
  Keep credentials out of source control. Once migrations are established,
  make hosted database schema changes through versioned migrations rather
  than direct dashboard edits.
- If Cloudflare Workers or zone-level cache rules are used, keep their
  deployable code/configuration in source control and deploy them through the
  GitHub pipeline. The exact Cloudflare deployment mechanism depends on the
  API hosting design.
- Supabase Free can be used to evaluate the two hosted projects, but inactivity
  pauses and lack of included database backups make it unsuitable as the
  assumed long-term Production plan. Select a production plan before launch.
- Supabase Branching and per-pull-request preview projects are optional and
  are not part of this initial workflow.

## Repository layout

- The Angular project is located in `source/vooka-ui`, including its Angular
  CLI configuration, package manifests, application source, and
  project-specific configuration.
- Keep repository-level files such as this specification and GitHub
  configuration at the repository root.
- Treat `source` as the home for independently maintained source projects;
  future projects can be added as sibling directories of `vooka-ui`.
- Keep each project self-contained for now. Do not introduce a monorepo
  workspace or root-level command orchestration.
- Use project-relative paths and run project commands from its directory.

## Initial implementation details

- Use browser geolocation to initialize the home page location and request
  permission when needed. Do not show listing data unless a location has been
  resolved. Searching for a place or dropping a map pin updates the location
  and refreshes the nearby-node lookup.
- Use a 20 km default search radius with user-selectable values from 5 km to
  100 km.
- The location map/search, category list, listing grid, and item-detail view
  use the backend contracts described in the NodeService design. Provider
  choices and exact grid breakpoints remain open.
- Keep login/signup non-functional. The About copy should explain VOOKA's
  location-based nearby discovery.
- Use Angular Material toolbar/menu/button components for the responsive
  header/navigation and listing presentation.
- The small-screen header uses an icon-only menu trigger; the larger-screen
  header uses a button explicitly labeled “Menu”. Both open Home and About
  navigation choices. Login/Signup is a non-navigating mock link.
- Keep the Angular project files together under `source/vooka-ui`. Provide
  standard `npm start`, `npm run build`, and `npm test` commands through that
  project's Angular CLI package scripts.

## Future scope requiring separate approval

- Real authentication and the listing-creation flow behind “Create Listing”.
- Production map/geocoding provider and deployment details.
- Any design or behavior not included in the initial implementation above.
