# VOOKA Technical Architecture and Operations

This document defines the application and backend architecture, APIs, data platform, deployment, and operational practices. It is part of the source of truth indexed by [VOOKA-DESIGN.md](VOOKA-DESIGN.md).

## Technical direction

- App location: `D:\Source\vooka\source\vooka-ui`.
- Use Angular 22.2.4, the latest stable release available when implementation
  begins.
- Use HTML5.
- Use Angular Material 22.2.6 (Google Material Design implementation) with a
  custom pastel pink/blue theme. Angular Material components are the default
  implementation for standard controls and surfaces; custom styling is limited
  to presentation and branding needs that Material components cannot express
  cleanly. The exact palette and contrast-checked tokens are pending the visual
  review.
- Use Angular standalone components, Angular Router for the Home, Browse,
  About,
  sign-in, account, profile-management, legal, review, and profile-detail
  views, and SCSS.
- Use Roboto typography; finalize header, background, and accent colors during
  the mobile-first visual review.
- Keep the initial implementation simple and easy to extend with additional
  features later.
- For the initial UI prototype, implement backend-facing behavior behind
  typed Angular services with in-memory mock implementations and representative
  fixture data. Do not make network/API, authentication, or browser-geolocation
  calls in mock mode. Keep interactions local to the running app and display a
  persistent, clearly visible demo-mode notice so sample profiles and locations
  cannot be mistaken for live results. Replace the mock implementations with
  real integrations only when their contracts and credentials are available.
- The first UI pass covers NearMe discovery, GPS-independent Browse, public
  profile details, About, and demo-only sign-in and therapist entry screens.
  Fixture interactions include expanding categories, choosing a province,
  city/place, and grouped suburb, filtering/sorting Browse results, and viewing
  sample reviews. Account/profile management, provider registration workflows,
  legal pages, and write/edit review flows remain future UI work.

## Proposed client NodeService design

- The Angular client will have a `NodeService` responsible for determining
  candidate node IDs from the selected search location using the client-side
  node-selection algorithm, and retrieving node, listing/profile, and item
  data from the backend. The home view controls presentation and invokes these
  operations as the user interacts with the UI.
- A node has a unique integer `NodeID` and a `NodeLoc` GPS location represented
  in decimal degrees. Other node fields are deferred until specified.
- On the home page, initialize `searchLocation` from the client's current
  location. If it cannot be determined, show “Unable to determine current
  location” and offer Browse; do not request geolocation-based profile data.
- Provide a location textbox and search button for partial place-name searches,
  plus a map that supports zooming and dropping a pin. A selected search result
  or dropped pin sets `searchLocation`. Use OpenStreetMap and a compatible
  geocoding provider for place search and map pin selection. All GPS locations,
  including active search points and node locations,
  use decimal degrees.
- The client-side node-selection algorithm uses `searchLocation` to determine
  which `NodeID` values to request. The default search radius is 20 km; the
  user may choose 5–100 km. The exact algorithm, grid origin, projection, edge
  rules, and ID calculation are specified in
  [VOOKA-NODES.md](VOOKA-NODES.md). The initial grid uses the South Africa
  bounding box and 5 km nominal spacing defined there. The server does not
  perform nearby-node or other geospatial queries for this flow.
- To find profiles, the client selects candidate node IDs using its
  node-selection algorithm and requests `/nodes/{NodeID}` directly. A 404
  means that node has no profile data; continue to the next candidate. Use the
  first candidate with data and its available categories and profile counts.
  The client owns node selection; there is no `/supernodes/{SuperNodeID}`
  fallback. Do not treat network or server errors as an empty result.
- NearMe is the initial location-discovery flow and uses NodeService and the
  client-side node-finding methodology. If no location can be resolved,
  return a user-action state directing the caller to manual location selection
  or Browse; do not substitute a guessed location or profile result.
- Manual Browse is separate from NodeService. It uses dedicated backend routes
  to navigate South African locations by Province, City/Town/Place, and
  Area/Suburb, then retrieve profiles for the selected area. The hierarchy
  response is `Province -> City/Town/Place -> Area/Suburb -> Profiles`.
- Browse route contracts use dedicated REST endpoints for province lists,
  city/town/place lists, grouped Area/Suburb lists, and profile results. The
  hierarchy must include a grouping label for each Area/Suburb. Exact route
  paths and response field names remain implementation decisions.
- Browse profile responses contain Name, Classification, Gender, Suburb,
  profile coordinates, and the profile identifier. The client calculates
  distance from the active Browse location to the profile and sorts or filters
  the returned rows. Category filtering uses the same category slugs defined
  for NodeService.
- Results for an active hierarchy/filter combination are returned without
  pagination in the initial Browse design. The server may cap or limit an
  unsafe result set later, but that behavior is not specified for the initial
  implementation.
- Levels with no available records are skipped from the hierarchy. If a
  requested hierarchy level has no matching records, return a clear
  application-level empty result rather than a server error.
- The Browse location filter defaults to browser GPS location and is
  independently replaceable through a direct user location action. It is not
  recalculated during Browse interaction after page load. The client compares
  the active location with a newly resolved browser GPS location; if distance
  exceeds 5 km, the UI applies the light-red refresh warning. Location
  precision, consent, and retention remain governed by the privacy document.
- Each node response includes no more than four available categories, and
  includes only categories with more than zero profiles. The category labels
  and URL slugs are:
  - `Massage` — `massage`
  - `Sensual Massage` — `sensual-massage`
  - `Healing/Spiritual` — `healing-spiritual`
  - `Sports` — `sports`
- When no profiles are found, show a concise “No profiles in your area”
  message. Do not show a profile/listing creation button.
- Render the selected node's available categories as distinct solid-color bars
  with a bold, left-aligned category name and a right-aligned profile count.
  Each bar spans the screen on small devices and is centered/pinned to a
  maximum width of 800px on larger screens. Selecting a category expands its
  profile grid directly below its bar and requests
  `/nodes/{NodeID}/{category-slug}/0`. Multiple category grids may be expanded
  at once.
- Show profiles in a zero-gap, borderless image grid: two profiles per row on
  phones, three or four on tablets, and about five on desktop-sized viewports.
  The content area is no wider than 800px. Each profile includes a picture and
  tagline; overlay the tagline on the picture and constrain it to the picture
  tile's bounds.
- Profiles are requested over HTTPS using
  `/nodes/{NodeID}/{category-slug}/{page}`. Page `0` is the first page. The
  caller supplies the category slug and page. Each profile includes an image,
  tagline, and identifier. Selecting a profile requests `/items/{ItemID}` and
  opens its detail view. The detail fields and presentation are deferred.
- Node, category, listing/profile, and item response schemas, pagination
  behavior beyond the first page, and the backend base URL remain open
  API-contract decisions.

## Backend database decision

- Use Supabase Database, a managed PostgreSQL database, as the backend store
  for node, profile, account, and review data.
- Provide a simple `Nodes` table for node records. The client computes node
  IDs from the selected search location and requests records directly by ID;
  the server does not need PostGIS or geospatial queries for node discovery.
  The exact table columns and node API response remain open contract
  decisions.
- Populate `Nodes` through a separate application/system, which is outside
  this implementation's scope. The VOOKA build/deployment pipeline must apply
  a database migration that creates the table if it does not exist; it does
  not populate node data.
- Use Supabase Auth with Google as the only initial sign-in provider. Use
  `auth.users.id` as the stable application `accountId`. Use Postgres Row Level
  Security (RLS) to ensure accounts can only manage their own account and
  profiles.
- Run the NodeService-compatible HTTPS API as a Cloudflare Worker. The Worker
  maps the existing node/profile routes to Supabase's HTTPS APIs and database
  functions. Forward a signed-in user's access token so Supabase RLS remains
  authoritative; never expose or send a Supabase service-role key to the
  browser. Keep any privileged credentials in environment-specific Worker
  secrets.
- Temporarily host the Angular static application on GitHub Pages until the
  planned Cloudflare infrastructure is ready. This is a throwaway publishing
  path, not a change to the target Cloudflare Pages architecture. Run local
  Angular development against the shared hosted Dev environment; a separate
  local Supabase stack is not part of the initial workflow.
- Store profile image objects in Cloudflare R2 and their metadata/ownership in
  Supabase. Use separate Dev and Production buckets. Keep unpublished uploads
  private and expose profile images only when their owning account publishes
  the profile with consent. Optimize images before upload; Supabase
  transformations require a paid plan, so do not depend on them for the
  free-tier design.
- In the temporary mock-data UI, load generic provider images from stable,
  uniquely seeded `picsum.photos` URLs using opaque demo-only seed values.
  Reuse each mock profile's image URL across views. Do not use Picsum for
  published/real provider photos; use the consented, VOOKA-managed image flow.
- Start both hosted Supabase projects and Cloudflare services on their Free
  plans, using free allowances wherever practical and accepting documented
  limits for the initial launch. Pricing/limits below were checked against
  official provider pages on 2026-11-09 and must be rechecked before launch:
  - Supabase Free allows two active projects, 500 MB database per project,
    5 GB egress, and 1 GB file storage. Projects can pause after a week of
    inactivity, and automatic backups are not included.
  - Cloudflare Workers Free includes 100,000 requests per day and 10 ms CPU
    time per invocation. Cached Worker requests still count toward the request
    allowance.
  - Cloudflare Pages Free allows 500 builds per month, one concurrent build,
    and 20-minute build timeouts.
  - Cloudflare R2 Standard Free includes 10 GB-month storage, one million
    Class A operations, ten million Class B operations per month, and no
    egress charge.
- Official plan references: [Supabase pricing](https://supabase.com/pricing),
    [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/),
    [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/),
    and [Cloudflare R2 pricing](https://developers.cloudflare.com/r2/pricing/).
  - These allowances are shared according to each provider's account-level
    limits. A custom domain, map/geocoding provider, or email service may add
    costs and is not included in the estimates.
- Free-tier inactivity pauses and lack of managed backups are accepted risks
  for the initial environment choice, not availability guarantees. Define a
  secure backup and restore procedure and test it before handling real user
  data. Reassess the Supabase production plan if the pause, recovery, storage,
  or quota limits are unacceptable.
- Keep the exact table design open until node, profile, review, and privacy
  fields are specified.

## HTTP caching decision

- Use Cloudflare Worker caching for cacheable, public API `GET` responses,
  with a 30-minute shared cache lifetime.
- Do not place authenticated or user-specific responses in a shared cache.
- Node detail and node/category/page profile requests can be keyed by their
  request URLs. Nearby-node requests only share entries when their location
  and radius inputs match; any location bucketing strategy remains undecided.
- Cache only data intended for public display, and account for the 30-minute
  delay when a provider pauses or removes a profile. Public image caching must
  not make unpublished profile photos publicly accessible.

## Authentication decision

- Use Supabase Auth for Google sign-up/sign-in. Other identity providers are
  deferred.
- A login represents one application account. An account may manage multiple
  profiles; separate staff logins for a shared business account are deferred.
- New accounts start as non-therapist accounts. Therapist registration is
  reviewed before `therapist=true` is set. Therapist status and `AccountName`
  are maintained by trusted backend operations. The applicant sees
  `Pending review`, `Approved`, or `Rejected` status. Rejection stores a short
  operator reason. A named trusted operator manually reviews the submitted
  business/personal name and provider details outside the app, then uses a
  privileged backend process to approve or reject the application.
- Account status is stored and enforced by the backend. Supported statuses are
  `Inactive`, `Active`, `Suspended`, `Locked`, and `Closed`. Trusted backend
  operations set status and an optional status message for non-active states;
  the app displays that message to the account owner. Owners may close their
  account. Operators may suspend, lock, reactivate, or close accounts according
  to backend authorization rules. RLS or equivalent server authorization must
  reject direct client attempts to change status, therapist status, or account
  name outside their permitted operations.
- Treat email address and optional phone number as profile/contact fields, not
  as account identifiers. Do not rely on email alone to link identities.
- Validate Supabase-issued tokens for authenticated requests. Apply database
  RLS to account/profile operations. Keep public node/profile data distinct
  from user-specific account data. Protect favorites, messages, and the
  signed-in user's Profile data as user-specific data.

## Backend environments and deployment

- Interim GitHub Pages publishing: add a repository workflow at
  `.github/workflows/deploy-pages.yml` that runs for each commit pushed to
  `main` (local commits publish after they are pushed). Run `npm ci`, the
  Angular test suite, and a production build from `source/vooka-ui` with the
  repository Pages base path `/vooka/`. Include an SPA `404.html` fallback and
  deploy the generated static artifact with GitHub Pages Actions. Configure
  the repository's Pages source as GitHub Actions. Grant only the Pages
  deployment permissions required and use no secrets. Remove this temporary
  workflow when the real Cloudflare deployment infrastructure is ready.
- Maintain a shared hosted Supabase Dev project and a separate Supabase
  Production project. Local application development uses Dev; no local
  Supabase stack is required initially. Keep Dev and Production data, OAuth
  callback configuration, Cloudflare Worker settings, and R2 buckets
  separate.
- Keep deployable database migrations, Worker/API code, Cloudflare Pages
  configuration, and GitHub Actions workflows in source control. Use
  versioned Supabase SQL migrations for schema, RLS policies, and database
  functions, including creation of the `Nodes` table when absent. Keep Dev
  seed data separate from Production; node data is populated externally and
  is out of scope.
- The planned Cloudflare GitHub Actions pipeline validates pull requests
  (including application checks and migration validation), deploys an approved
  merge to Dev, and runs Dev smoke checks. Promote the same reviewed commit to
  Production only after a manual GitHub Environment approval. Apply migrations
  before the corresponding application/API deployment.
- Build and deploy the Angular app to separate Cloudflare Pages Dev and
  Production targets; deploy separate Cloudflare Workers and configure
  environment-specific Supabase/R2 bindings. Use runtime environment
  configuration so the tested artifact/commit can be promoted without
  embedding production credentials in the client build.
- Configure Google Analytics 4 without collecting or forwarding personal
  information. Keep Dev traffic out of Production reporting by using
  environment-specific measurement configuration or an equivalent filter;
  finalize this alongside the consent design.
- Use Supabase CLI for migrations and Wrangler for Cloudflare deployment from
  the workflow. Store separate project references, OAuth settings, and
  secrets in GitHub Environments/Cloudflare secrets; never commit credentials.
  Once migrations are established, make hosted schema changes through
  reviewed, versioned migrations rather than dashboard edits.
- Before launch, create encrypted manual SQL exports for Dev and Production,
  test restore procedures, and document a recovery runbook. Use
  Cloudflare/Supabase dashboards, quota alerts, basic error logging, and a
  named incident owner for monitoring and incident response. The Free plan does not
  provide managed database backups, and Cloudflare/Supabase free allowances
  can be exhausted or paused; document the operational response and upgrade
  triggers.
- Do not create per-pull-request Supabase projects initially; local preview
  builds and Dev are sufficient for the first workflow.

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
  permission when needed. Do not show geolocation-based NodeService profiles
  unless a location has been resolved. If location is unavailable or denied,
  provide the GPS-independent Browse option; users may also choose Browse
  voluntarily. Searching for a place or dropping a map pin updates the
  location and reruns the client-side node-selection algorithm before
  requesting the resulting node IDs.
- Use a 20 km default search radius with user-selectable values from 5 km to
  100 km.
- The location map/search, category list, profile grid, and profile-detail view
  use the backend contracts described in the NodeService design. Manual Browse
  uses separate backend routes and remains a distinct, GPS-independent flow;
  its detailed experience and API contracts remain open.
- Allow anonymous visitors to browse public content and initiate contact, but
  require Google-authenticated accounts for favorites and in-system
  messaging. Anonymous contact initiation uses provider profiles' public
  phone/email links. Add the `Therapists` menu destination for all visitors
  and `Profile` for signed-in users. The Therapists destination shows the
  Therapist Dashboard for therapist accounts
  and `Register As Therapist` for other signed-in accounts; anonymous
  visitors see a sign-in prompt explaining therapist registration. The
  registration flow collects a Business Name or Personal Name and persists it
  as `AccountName` through the backend. An operator manually reviews
  registrations outside the app before the backend marks the account as a
  therapist; therapists can edit `AccountName` in the Account view.
- The Therapist Dashboard includes Account and per-profile views for launch;
  Billing and Stats remain deferred. The user's Profile page is separate from provider profiles
  and supports optional display name, gender, race, date of birth, and profile
  picture fields. They are private unless the user opts to share them; sharing
  controls/audience and gender/race choices remain to be designed. Use
  `ProfileTitle` for the provider profile title/name field.
- The About copy should explain VOOKA's location-based massage-profile
  discovery.
- Use Angular Material toolbar/menu/button components for the responsive,
  mobile-first header/navigation and profile presentation.
- The small-screen header uses an icon-only menu trigger; the larger-screen
  header uses a button explicitly labeled “Menu”. Both open Home, Browse,
  About, Therapists, and legal navigation choices. Signed-in users also see
  Profile. Signed-out users can sign up/sign in with Google; signed-in users
  can reach their account/profile dashboard.
- Implement Google sign-up/sign-in and account/profile management. Accounts
  can create, edit, publish, pause, and delete owned profiles; publication
  requires explicit consent. Reviews are planned for launch, with detailed
  eligibility and moderation rules still open.
- Show the logged-in account's current status (`Inactive`, `Active`,
  `Suspended`, `Locked`, or `Closed`) in the owner dashboard. Status meanings
  and status-management workflows remain deferred.
- Provide manual Browse as a GPS-independent option and location-permission
  fallback. It uses dedicated backend routes, not NodeService; the detailed
  Browse experience is deferred.
- Configure Google Analytics 4 only after the privacy notice and consent
  behavior have been reviewed and a required accept/reject consent banner is
  available. Send only page view, Browse step, NearMe result, profile view, and
  contact-initiation events. Do not include personal/account/profile data or
  precise location in events; keep Dev measurement separate from Production.
- Include Terms of Use and a POPIA privacy notice and consent flow. Use
  placeholder legal copy only during development; have qualified South
  African counsel review and approve user-facing legal text and compliance
  practices before public launch.
- Keep the Angular project files together under `source/vooka-ui`. Provide
  standard `npm start`, `npm run build`, and `npm test` commands through that
  project's Angular CLI package scripts.

## Open technical and operational decisions

- Confirm persisted/API NodeID records use the grid definition and version in
  [VOOKA-NODES.md](VOOKA-NODES.md) before deploying node selection.
- Define backup/recovery, monitoring, quota alerts, and support/incident response before production launch.
