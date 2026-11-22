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
- **Tagline:** “Replenish your self”
- **Purpose:** A location-based website for discovering massage-provider
  profiles. The About page should explain that VOOKA helps users find nearby
  massage profiles.
- **Initial scope:** A location-based home page that discovers nearby nodes
  and massage profiles through the backend API, plus account/profile
  management, reviews, manual browsing by South African location, an About
  page, and required legal/privacy pages.
- **Home page:** Use the device's current location as the initial search
  location. Let users search for a place by partial name, choose a map
  location, and adjust the search radius. Also provide a manual Browse path
  that works without browser location. Show available massage categories,
  profile tiles, and profile details according to the NodeService flow below.

## Visual design

- Use HTML5 and Google Material Design with a pastel pink and blue palette.
  Exact colors and theme roles are open for visual review; propose
  mobile-first design directions before choosing final color tokens.
- Design mobile-first, then enhance the layout for tablets and desktop.
  Maintain accessible contrast, readable type, and touch-friendly controls.
- Each profile is an image-led tile with its tagline overlaid on the image.
  Tiles have no borders, padding, or gaps between them.
- Keep each tagline within its image tile's bounding box; wrap or clamp text as
  needed. Maintain legibility over both light and dark image backgrounds.
- Display categories as full-width colored bars on small screens and within a
  centered 800px-wide area on larger screens. Each category has a distinct
  solid background, bold left-aligned category name, and right-aligned profile
  count.
- Expanding a category inserts its profiles directly beneath that category
  bar, before the next category bar. Multiple categories may remain expanded.
- Keep the presentation focused on profile images and overlaid taglines; show
  additional information on a separate profile-detail view.

## Responsive layout and image constraints

- **Phones:** Show two profile tiles per row.
- **Tablets:** Show three or four tiles per row, depending on available width.
- **Larger screens (laptops/desktops):** Show about five tiles per row.
- The profile content area is centered and no wider than 800 CSS pixels on any
  viewport. Tiles have no padding or spacing between them.
- Preserve a fluid grid at intermediate widths and size images to fill their
  tiles without overflow. Taglines must not overflow their tiles. Exact
  breakpoints are an implementation decision.

## Profile massage-area graphic

- Use the T-pose SVG at `source/vooka-ui/public/dummy.svg` to show the
  massage-area states for an individual profile. Use the same graphic in the
  public profile detail view and the owner profile-management screen.
- The artwork is a vertically bisected body showing the subject's left side
  (the viewer's right) and its labels. Position the graphic flush to the left
  of the screen or left side of its containing visual element; do not center
  the body within that element.
- Each body segment uses one of three states: `Massaged` is green,
  `NotMassaged` is red, and `Off` is dark gray. For `Off`, hide the segment's
  connector line and label. Connector/label color treatment for non-Off states
  follows the supplied SVG.
- In the owner profile-management screen, provide a dropdown for each body
  part to select `Off`, `Massaged`, or `NotMassaged`. The body segment is also
  interactive: activating it cycles through `Off` → `Massaged` →
  `NotMassaged` → `Off`. Keep each dropdown and the graphic synchronized when
  either input changes a part's state.
- The profile's `stateString` encodes all 12 parts using the unique one-letter
  codes below. A code without a suffix means `Massaged`; a code followed by
  `-` means `NotMassaged`; a missing code means `Off`. For example,
  `HFAG-LE-` means Head, Face, Arms are Massaged; Groin and Feet are
  NotMassaged; and Neck, Shoulders, Hands, Chest, Back, Stomach, and Legs are
  Off. A new profile starts with an empty `stateString`, meaning all parts are
  `Off`.

| Name | Code | LineName | SegmentName | LabelName |
| --- | --- | --- | --- | --- |
| Head | `H` | `line-head` | `head` | `text-head` |
| Face | `F` | `line-face` | `face` | `text-face` |
| Neck | `N` | `line-neck` | `neck` | `text-neck` |
| Shoulders | `S` | `line-shoulders` | `shoulders` | `text-shoulders` |
| Hands | `D` | `line-hands` | `hands` | `text-hands` |
| Arms | `A` | `line-arms` | `arms` | `text-arms` |
| Chest | `C` | `line-chest` | `chest` | `text-chest` |
| Back | `B` | `line-back` | `back` | `text-back` |
| Stomach | `T` | `line-stomach` | `stomach` | `text-stomach` |
| Groin | `G` | `line-groin` | `groin` | `text-groin` |
| Legs | `L` | `line-legs` | `legs` | `text-legs` |
| Feet | `E` | `line-feet` | `feet` | `text-feet` |

## Profile operating hours and absences

- Each profile has a recurring weekly operating-hours schedule. Configure it
  by day of the week, with each day divided into 30-minute intervals. The
  profile owner can set each interval to `On` (green) or `Off` (gray).
- A profile owner can add an absence with a start date and time and an end
  date and time. During an absence, any weekly operating-hour intervals that
  fall within the absence are treated as `Off`; the absence overrides the
  regular weekly schedule for that period.
- The default weekly schedule for a new profile, the timezone used to
  interpret schedule and absence times, and the handling of absence boundaries
  that do not align with 30-minute intervals remain to be decided.
- Whether an absence is scoped to an individual profile or can be configured
  as an account-level default is not specified.

## Navigation and pages

- Provide a home/profile-discovery page, About page, sign-up/sign-in flow,
  account management, profile management, Terms of Use, and a POPIA privacy
  notice. Provide a Browse page that is available regardless of location
  permission.
- Show VOOKA and its tagline in the app header/branding.
- Offer Google sign-up/sign-in. An authenticated account can manage one or more
  provider profiles; each profile is owned by one account, and profiles do not
  have separate login credentials. One login per account is in the initial
  scope.
- Add a `Therapists` menu option for signed-in and anonymous visitors. The
  destination adapts to authentication and the account's therapist status as
  specified in Signup, user profiles, and therapist access below. Anonymous
  visitors see a sign-in prompt explaining therapist registration.
- Show a signed-in user's separate `Profile` page in the menu. It is the user's
  application profile, not a public provider profile.
- Anonymous visitors can browse public content and initiate contact. Favorites
  and in-system messaging are available only to signed-in users; the
  contact-initiation interaction uses public phone/email links on provider
  profiles.
- Account owners can create, edit, publish, pause, and delete their profiles.
  Require the owner’s informed consent before publishing a profile or its
  personal information.
- Provide a signed-in owner dashboard for maintaining their account and
  profiles. Show the account status as one of `Inactive`, `Active`,
  `Suspended`, `Locked`, or `Closed`. Status definitions, transitions, and
  administrative actions remain open; platform-staff admin tools are not in
  the initial scope.
- Manual browsing is available as a navigation option and as the fallback
  when browser location is unavailable or denied. The hierarchy is
  `Province → City/Town/Place → Area/Suburb → Profiles`. Manual browsing uses
  separate backend routes and does not use NodeService. Detailed Browse
  interactions, route contracts, data hierarchy, filtering, and pagination
  are deferred for later design.
- Configure Google Analytics 4 for site measurement. Do not send personally
  identifying information, account data, profile details, or precise location
  in analytics events. The consent behavior and final event plan require
  privacy/legal review before enabling tracking for users.
- Include public reviews in the planned first release. Review eligibility,
  identity display, editing/deletion, moderation, and responses remain open
  design decisions.
- On smaller screens, use a burger menu for navigation.
- On larger viewports, show a fully named “Menu” control rather than only the
  burger icon.
- Provide links to the Terms of Use and privacy notice from the site footer
  and account/profile consent flows.
- The About page should explain that VOOKA helps users discover nearby massage
  profiles through location-based search. Do not imply that actual GPS access
  is implemented unless it is available in the running product.
- Home intro: “Find a massage profile near you” with supporting copy focused on
  discovering massage providers nearby.
- About copy: VOOKA helps people discover massage profiles near their chosen
  location. If the running preview still uses sample data or does not access
  device location, state that clearly.
- The site must provide Terms of Use and a POPIA-focused privacy notice and
  consent flow. Legal wording and the final compliance approach require review
  by qualified South African counsel before public launch.
- The initial launch market is South Africa. Users and provider-profile owners
  must be 18 or older. The age-assurance method is not yet decided.

## Technical direction

- App location: `D:\Source\vooka\source\vooka-ui`.
- Use Angular 22.2.4, the latest stable release available when implementation
  begins.
- Use HTML5.
- Use Angular Material 22.2.6 (Google Material Design implementation) with a
  custom pastel pink/blue theme. The exact palette and contrast-checked tokens
  are pending the visual review.
- Use Angular standalone components, Angular Router for the Home, Browse,
  About,
  sign-in, account, profile-management, legal, review, and profile-detail
  views, and SCSS.
- Use Roboto typography; finalize header, background, and accent colors during
  the mobile-first visual review.
- Keep the initial implementation simple and easy to extend with additional
  features later.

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
  or dropped pin sets `searchLocation`. The geocoding/map provider is not yet
  specified. All GPS locations, including search points and node locations,
  use decimal degrees.
- The client-side node-selection algorithm uses `searchLocation` to determine
  which `NodeID` values to request. The default search radius is 20 km; the
  user may choose 5–100 km. The exact algorithm, grid origin, projection, edge
  rules, and ID calculation remain open design decisions. The server does not
  perform nearby-node or other geospatial queries for this flow.
- Nodes are spaced approximately 10 km apart.
- To find profiles, the client selects candidate node IDs using its
  node-selection algorithm and requests `/nodes/{NodeID}` directly. A 404
  means that node has no profile data; continue to the next candidate. Use the
  first candidate with data and its available categories and profile counts.
  The client owns node selection; there is no `/supernodes/{SuperNodeID}`
  fallback. Do not treat network or server errors as an empty result.
- Manual Browse is separate from NodeService. It uses dedicated backend routes
  to navigate South African locations by Province, City/Town/Place, and
  Area/Suburb, then retrieve profiles for the selected area without GPS or a
  radius search. Exact hierarchy records, routes, response shape, category
  filtering, and pagination will be designed separately.
- Each node response includes no more than four available categories, and
  includes only categories with more than zero profiles. The category labels
  and URL slugs are:
  - `Massage` — `massage`
  - `Adult Massage` — `adult-massage`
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
- Host the Angular static application on Cloudflare Pages. Run local Angular
  development against the shared hosted Dev environment; a separate local
  Supabase stack is not part of the initial workflow.
- Store profile image objects in Cloudflare R2 and their metadata/ownership in
  Supabase. Use separate Dev and Production buckets. Keep unpublished uploads
  private and expose profile images only when their owning account publishes
  the profile with consent. Optimize images before upload; Supabase
  transformations require a paid plan, so do not depend on them for the
  free-tier design.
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

## Account and profile model

- An account represents a sole provider or a massage business. One account
  may own one or more provider profiles; each profile belongs to exactly one
  account. A profile is a public presence, not a login identity.
- Use the Supabase Auth user UUID as the stable application `accountId`.
  Never use email as the account key. One login per account is in the initial
  scope; shared staff access is deferred.
- An authenticated account can create, edit, publish, pause, and delete its
  profiles. Enforce ownership in the backend/database with RLS; hiding controls
  in the client is not sufficient authorization.
- Show the signed-in account's status as `Inactive`, `Active`, `Suspended`,
  `Locked`, or `Closed`. The status source of truth, definitions, transitions,
  user-facing effects, and authorized status changes remain open decisions.
  The initial admin UI is the owner's account/profile dashboard; platform
  staff administration is deferred.
- Require account/profile owners and site users to be at least 18. The launch
  market is South Africa. The age-assurance method, and any additional age
  controls for the Adult Massage category, remain to be decided before launch.
- Profile detail fields and which details are public remain deferred. Require
  explicit owner consent before publishing a profile, photo, or personal
  information; allow an owner to pause or remove a profile and initiate
  account/profile deletion.
- Include a `Defaults` section in the account area of the owner admin panel.
  The account can configure a default Massage Body state and default weekly
  operating hours. Each profile can independently use the account default or
  provide its own Massage Body state and/or operating-hours schedule. A
  profile using an account default inherits the account's current value;
  profile-specific values override the default for that setting.
- Reviews are planned for the first release. Who may review, whether reviews
  require a verified service interaction, identity display, owner responses,
  edits/deletion, and moderation/reporting rules must be decided before review
  functionality is implemented.

## Signup, user profiles, and therapist access

- Anyone can create a VOOKA user account using Google sign-in. Anonymous
  visitors can browse and see public content around them, and can initiate
  contact; only signed-in users can save favorites or use in-system messaging.
  Anonymous visitors initiate contact through public phone/email links on
  provider profiles. Which contact details a provider may publish and the
  corresponding privacy controls remain to be designed.
- All signed-in users have a user Profile page, distinct from provider
  profiles. It lets the user set their display name, gender, race, date of
  birth, and profile picture. These fields are optional and private unless
  the user chooses to share them. Define the sharing controls and audience,
  whether sharing is configured field-by-field or for the whole profile, the
  curated gender/race options, and how profile pictures are stored/served.
  Treat these fields, especially date of birth and race, as personal
  information and define their purpose, access, retention, and deletion in the
  privacy design before collection.
- Every account has a backend-managed therapist flag (`therapist`, boolean).
  An account with `therapist=true` sees the Therapist Dashboard at the
  Therapists destination. It contains an Account view and a Profiles area
  where each provider profile has its own view. Billing and Stats are planned
  dashboard areas, with behavior and scope TBD.
- An account with `therapist=false` sees a `Register As Therapist` link at the
  Therapists destination, leading to the therapist registration flow. The flow
  asks for a Business Name or Personal Name; the backend stores the chosen
  value as the account's `AccountName`. The backend, not a client-only flag,
  is authoritative for therapist status and account name. Registration
  requires manual review by an operator outside the app before the account
  becomes `therapist=true`; review criteria and the user-facing status flow
  are TBD. Therapists can edit `AccountName` in the dashboard's Account view.
- A therapist can add one or more provider profiles under the account. Each
  has a profile title (provisional field name: `ProfileTitle`) and the
  profile-specific information defined by the provider-profile design. The
  exact title field name and the remaining profile fields are open until that
  design is settled.
- Favorites and in-system messages require authentication. Message
  participants must be signed-in users; message eligibility, blocking/report
  controls, retention, notifications, and moderation are open design work.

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
  are maintained by trusted backend operations; define review authority,
  status transitions, and authorization rules with the registration flow.
  Therapists may edit `AccountName` from their Account view.
- Treat email address and optional phone number as profile/contact fields, not
  as account identifiers. Do not rely on email alone to link identities.
- Validate Supabase-issued tokens for authenticated requests. Apply database
  RLS to account/profile operations. Keep public node/profile data distinct
  from user-specific account data. Protect favorites, messages, and the
  signed-in user's Profile data as user-specific data.

## Privacy, consent, and legal requirements

- Launch in South Africa and design for review against the Protection of
  Personal Information Act (POPIA). Provide Terms of Use, a privacy notice,
  and clear consent before collecting optional location data or publishing a
  provider's profile/photo. Record the applicable notice/consent version and
  time for profile publication. Refer to the
  [official POPIA Act page](https://www.gov.za/documents/protection-personal-information-act).
- Collect only information needed for the stated service. Document purposes,
  retention, correction/access/deletion request handling, profile/account
  deletion, security safeguards, and the contact/complaint process. Do not
  treat consent as a substitute for assessing all lawful processing
  requirements.
- Before launch, obtain qualified South African legal review of the Terms of
  Use, privacy notice, consent language, age policy, review rules, and the
  platform's POPIA responsibilities. Confirm any Information Officer,
  operator-contract, incident/breach, and cross-border transfer obligations
  with counsel/the Information Regulator.
- Evaluate data residency and international transfers for Supabase, Cloudflare
  Workers/Pages/R2, Google sign-in and Google Analytics 4, and any
  map/geocoding provider before selecting production settings. Exact location
  precision, collection, retention, and whether it is persisted remain open
  decisions.
- Google Analytics 4 is the only planned site analytics product. Do not send
  personal/account/profile information or precise location in analytics
  events. Define the consent mode, event plan, and Dev-versus-Production
  measurement configuration with privacy/legal review before enabling it for
  users. Do not add advertising or other analytics products to the initial
  scope.

## Backend environments and deployment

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
- The GitHub Actions pipeline validates pull requests (including application
  checks and migration validation), deploys an approved merge to Dev, and
  runs Dev smoke checks. Promote the same reviewed commit to Production only
  after a manual GitHub Environment approval. Apply migrations before the
  corresponding application/API deployment.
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
- Before launch, define and test encrypted database backup/restore, error
  monitoring, incident response, and quota alerts. The Free plan does not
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
- The Therapist Dashboard includes Account and per-profile views; Billing and
  Stats are TBD. The user's Profile page is separate from provider profiles
  and supports optional display name, gender, race, date of birth, and profile
  picture fields. They are private unless the user opts to share them; sharing
  controls/audience and gender/race choices remain to be designed. Use
  `ProfileTitle` provisionally for a provider profile's title field.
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
  behavior have been reviewed. Do not include personal/account/profile data or
  precise location in events; keep Dev measurement separate from Production.
- Include Terms of Use and a POPIA privacy notice and consent flow. Use
  placeholder legal copy only during development; have qualified South
  African counsel review and approve user-facing legal text and compliance
  practices before public launch.
- Keep the Angular project files together under `source/vooka-ui`. Provide
  standard `npm start`, `npm run build`, and `npm test` commands through that
  project's Angular CLI package scripts.

## Open design work before implementation

- Review proposed mobile-first pastel pink/blue visual directions and settle
  exact colors, contrast, and design tokens.
- Design the Browse screens, Province → City/Town/Place → Area/Suburb
  navigation, its separate backend route/data contracts, and profile
  filtering/order/pagination.
- Design the owner dashboard and account-status presentation; define the
  meanings, transitions, effects, and authorized changes for each status.
- Define manual therapist-registration review criteria, the responsible
  operator, and the user-facing status flow; decide whether any review
  tooling is needed despite platform-staff admin tools being out of scope.
- Define provider profile fields and the Therapist Dashboard's
  Account/Profiles/Billing/Stats scope.
- Define the curated gender/race options and whether user Profile sharing is
  configured field-by-field or for the whole profile. Define sharing
  controls/audience, profile-picture handling, and privacy/retention rules.
- Define which provider phone/email details may be public and their privacy
  controls. Define messaging eligibility, blocking/reporting, retention, and
  notifications, plus favorite behavior and account-deletion handling.
- Decide profile-detail fields, age
  assurance, review eligibility and moderation, and profile reporting/takedown.
- Define validation behavior for malformed `stateString` values.
- Decide the new-profile operating-hours default, the timezone for schedule and
  absence times, and how absence boundaries align with 30-minute intervals.
- Decide the map/geocoding provider and costs, location precision/retention,
  and Google Analytics 4 events, consent behavior, and environment setup.
- Complete South African legal review of Terms/Privacy/consent and POPIA
  responsibilities. Define backup/recovery, monitoring, quota alerts, and
  support/incident response before production launch.

## Future scope requiring separate approval

- Shared multi-user access to a business account, additional sign-in
  providers, bookings, payments, platform-staff admin tools, and analytics
  products beyond Google Analytics 4.
- Any design or behavior not included in the initial implementation above.
