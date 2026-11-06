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
- **Initial scope:** A home page showing a small grid of sample classified-ad
  categories and an About page. Login/signup is a mock link only; no real
  authentication or location implementation has been requested.
- **Sample content:** Show 10 random-looking classified items. Category examples
  include Plumbing, Handyman, Hairdresser, Nannies Wanted, Missed Connections,
  and Lost & Found. Use random images. Each image has its category/title
  overlaid on it.

## Visual design

- Use HTML5 and Google Material Design, with a purple theme.
- Make the design responsive and suitable for phones, tablets, laptops, and
  desktop screens.
- Each listing is an image-led card with its title placed over the image.
- Select a dark title color for light image backgrounds and a light title color
  for dark image backgrounds, so the title remains legible. The initial sample
  content assigns the appropriate contrast style per image, with a matching
  translucent gradient behind the overlaid title.
- Use a 4:3 image crop, rounded card corners, subtle elevation, and a centered
  introductory heading above the listings.
- Leave space/padding between cards, especially in multi-column layouts.
- Keep the presentation focused on the image and category title; richer
  classified-ad details are outside the initial scope.

## Responsive layout and image constraints

- **Phones:** One item per row. The image/card should occupy about 95% of the
  device width, with a maximum image width of 400 CSS pixels.
- **Tablets:** Two items side by side, with padding/gaps between them.
- **Larger screens (laptops/desktops):** Show up to five items per row (four or
  five depending on available width), with consistent spacing. The maximum
  image width is 800 CSS pixels for viewports larger than a cellphone.
- Preserve the grid behavior at intermediate widths; do not force five columns
  when the available card width would make the content cramped.
- Use responsive image sizing so images scale down to fit their cards and do
  not exceed the specified maximum widths.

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

- The Angular client will have a `NodeService` responsible for retrieving nodes
  near a supplied GPS point and radius in kilometers, and for retrieving node
  and listing data from the backend.
- A node has a unique integer `NodeID` and a `NodeLoc` GPS location represented
  in decimal degrees. Other node fields are deferred until specified.
- The nearby-node lookup returns a list of nodes matching the requested point
  and radius. All GPS locations specified or used by the client, including
  search points and node locations, use decimal degrees. The backend route and
  request/response shape are not yet defined.
- Node detail is requested over HTTPS from `/nodes/{NodeID}/`. The response
  includes node data and available categories with their listing counts.
- `NodeService` provides general-purpose operations to find nearby nodes, get
  data for a node, and get listings for a node/category/page. It does not own
  the UI's navigation, category selection, or request sequence. The active view
  determines which operations to call and when, so different views can compose
  these operations for their needs.
- Listings are requested over HTTPS using
  `/nodes/{NodeID}/{category}/{page}`. Page `0` is the first page. The caller
  supplies the category and page; `NodeService` does not choose categories or
  automatically fetch listings based on node details.
- Each listing includes a thumbnail image and tagline text to overlay on the
  image. Other listing fields and presentation details are deferred.
- The backend base URL, nearby-node route, category identifier/URL format, and
  exact response schemas remain open API-contract decisions.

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

- Responsive grid breakpoints: one column below 600px, two columns from 600px,
  four columns from 960px, and five columns from 1280px. The grid must remain
  fluid and avoid overflow between breakpoints.
- On phones, use a centered card/image capped at 400px and approximately 95vw.
  At wider viewports, cards/images may scale up but images must be capped at
  800px.
- Use responsive image sources: 400px-wide images for phone viewports and
  800px-wide images for wider viewports. Images are externally hosted on
  Unsplash; no API key or user data is sent.
- Use a finite, hard-coded array of 10 sample classifieds with image URL,
  category title, and an explicit light/dark text-contrast choice per image.
- Sample categories and image subjects, in display order: Plumbing
  (`photo-1581578731548-c64695cc6952`, dark title), Handyman
  (`photo-1504307651254-35680f356dfd`, light title), Hairdresser
  (`photo-1522335789203-aabd1fc54bc9`, light title), Nannies Wanted
  (`photo-1503454537195-1dcabb73ffb9`, dark title), Missed Connections
  (`photo-1517841905240-472988babdf9`, dark title), Lost & Found
  (`photo-1553062407-98eeb64c6a62`, light title), Furniture
  (`photo-1555041469-a586c61ea9bc`, dark title), Pet Sitting
  (`photo-1543466835-00a7907e9de1`, dark title), Gardening
  (`photo-1416879595882-3373a0480b5b`, light title), and Electronics
  (`photo-1518770660439-4636190af475`, light title). Append Unsplash image
  parameters for automatic format, crop-to-fill, width (400 or 800), and
  quality.
- Keep login/signup non-functional and do not request GPS permission. The About
  copy must explain the intended GPS-based nearby discovery while making clear
  that GPS is not yet active in this initial mockup.
- Use Angular Material toolbar/menu/button components for the responsive
  header/navigation and listing presentation.
- The small-screen header uses an icon-only menu trigger; the larger-screen
  header uses a button explicitly labeled “Menu”. Both open Home and About
  navigation choices. Login/Signup is a non-navigating mock link.
- Keep the Angular project files together under `source/vooka-ui`. Provide
  standard `npm start`, `npm run build`, and `npm test` commands through that
  project's Angular CLI package scripts.

## Future scope requiring separate approval

- Production GPS behavior and location permissions.
- Real authentication, data sources, user-created listings, and listing details.
- Any design or behavior not included in the initial implementation above.
