# VOOKA Product Specification

This document defines the product scope, navigation, user and therapist journeys, and product-level open decisions. It is part of the source of truth indexed by [VOOKA-DESIGN.md](VOOKA-DESIGN.md).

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
  profile tiles, and profile details according to the NodeService flow in
  [VOOKA-TECHNICAL.md](VOOKA-TECHNICAL.md).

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

## Future scope requiring separate approval

- Shared multi-user access to a business account, additional sign-in
  providers, bookings, payments, platform-staff admin tools, and analytics
  products beyond Google Analytics 4.
- Any design or behavior not included in the initial implementation above.

## Open product decisions

- Design the Browse screens, Province → City/Town/Place → Area/Suburb flow, filtering/order/pagination, and its route/data contracts.
- Define account-status meanings, transitions, effects, and authorized changes; define therapist-review criteria, responsible operator, user-facing statuses, and whether review tooling is needed.
- Define provider-profile fields and the Therapist Dashboard's Account/Profiles/Billing/Stats scope.
- Define user Profile sharing controls/audience and curated gender/race choices.
- Decide which provider phone/email details may be public and define messaging eligibility, blocking/reporting, notifications, favorite behavior, and account-deletion handling.
- Decide profile-detail fields, age assurance, review eligibility/moderation, and profile reporting/takedown.
