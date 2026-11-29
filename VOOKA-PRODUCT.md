# VOOKA Product Specification

This document defines the product scope, navigation, user and therapist journeys, and product-level open decisions. It is part of the source of truth indexed by [VOOKA-DESIGN.md](VOOKA-DESIGN.md).

## Product overview

- **Name:** VOOKA
- **Tagline:** “Replenish your self”
- **Purpose:** A location-based website for discovering massage-provider
  profiles. The About page should explain that VOOKA helps users find nearby
  massage profiles.
- **Initial scope:** A location-based NearMe home page that discovers nearby
  nodes and massage profiles through the backend API, plus account/profile
  management, reviews, manual browsing by South African location, an About
  page, and required legal/privacy pages.
- **Home page:** The NearMe option uses the user's current or manually selected
  location and the NodeService node-finding methodology. Let users search for a
  place by partial name, choose a map location, and adjust the search radius.
  If NearMe cannot determine a location, show a clear message directing the
  user to choose a location manually or choose Browse. Also provide a manual Browse path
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
  profiles. Providers may publish either or both approved phone and email
  contact details.
- Signed-in users may favourite profiles without a launch limit or notification
  feature.
- Signed-in users may send basic in-system messages to provider profiles.
  Participants must remain signed-in account users. Users may block or report
  other users/profiles; reports enter a moderation queue handled by a trusted
  operator.
- Account owners can create, edit, publish, pause, and delete their profiles.
  Require the owner’s informed consent before publishing a profile or its
  personal information.
- Provide a signed-in owner dashboard for maintaining their account and
  profiles. Show the account status as one of `Inactive`, `Active`,
  `Suspended`, `Locked`, or `Closed`.
  - `Inactive`: registered but not yet approved as a provider.
  - `Active`: normal account status.
  - `Suspended`: account is temporarily under enforcement.
  - `Locked`: account is locked for a security or identity issue.
  - `Closed`: account was closed by its owner or reached a final closed state.
  - A trusted operator may set an optional status message when changing a
    status to `Inactive`, `Suspended`, `Locked`, or `Closed`. Display that
    message to the account owner in the app UI.
- Account owners may close their account. A trusted operator may suspend,
  lock, reactivate, or otherwise change status through a secure backend or
  operator process. Backend authorization is authoritative; client-only
  controls are not authorization. Platform-staff tooling is outside the
  initial app scope.
- Manual browsing is available as a navigation option and as the fallback
  when browser location is unavailable or denied. The hierarchy is
  `Province → City/Town/Place → Area/Suburb → Profiles`. Manual browsing uses
  separate backend routes and does not use NodeService.
- The Browse page opens with a visible list of all provinces, not a dropdown.
  Selecting a province adds and enables a Province filter at the top and
  advances to a visible list of City/Town/Place options for that province.
  Selecting a city/town/place adds and enables a City/Town/Place filter to the
  right of the Province filter and advances to the area's suburb selection.
- Area/Suburb options are grouped by location. For example, both Tableview and
  Parklands appear under a `Blouberg` grouping. Selecting an Area/Suburb adds
  and enables it as the filter furthest to the right, alongside the Province
  and City/Town/Place filters.
- The Browse results page shows all matching profiles in a table grid. Each
  row shows profile name, classification, gender icon, suburb, and distance
  from the selected current location.
- Browsing supports filtering by massage category. Profile results are sorted
  by profile name or nearest location. List all matching profiles for the
  active filter combination; do not add pagination at this stage.
- Levels with no available records are skipped in the hierarchy and the page
  shows a clear empty state.
- Configure Google Analytics 4 for site measurement after a required
  accept/reject consent banner. The launch events are page view, Browse step,
  NearMe result, profile view, and contact initiation. Do not send personally
  identifying information, account data, profile details, or precise location
  in analytics events. The consent behavior and final event plan require
  privacy/legal review before enabling tracking for users.
- Include public reviews in the planned first release.
- Signed-in users may submit reviews; verification of a completed service is
  not required for launch. Reviews use anonymous attribution rather than the
  user's public name or Profile.
- A review author may edit or delete their own review. Provider profile owners
  may respond to reviews. Owner responses require provider consent and are
  subject to the same public-profile approval and publication controls.
- Signed-in users may report reviews. Reports enter a moderation queue handled
  by a trusted operator, who may hide or remove a review and apply account or
  profile action through the approved backend process.
- On smaller screens, use a burger menu for navigation.
- On larger viewports, show a fully named “Menu” control rather than only the
  burger icon.
- Provide links to the Terms of Use and privacy notice from the site footer
  and account/profile consent flows.
- The About page should explain that VOOKA helps users discover nearby massage
  profiles through location-based search. Do not imply that actual GPS access
  is implemented unless it is available in the running product.
- Home discovery intro: Do not display an eyebrow, promotional heading, or
  supporting marketing paragraph above the discovery controls. Keep the page
  focused on the location control and categorized profile results.
- About copy: VOOKA helps people discover massage profiles near their chosen
  location. If the running preview still uses sample data or does not access
  device location, state that clearly.
- The site must provide Terms of Use and a POPIA-focused privacy notice and
  consent flow. The owner has chosen not to obtain formal external South African
  legal review before public launch. Terms, privacy notice, consent language,
  age/Sensual policy, reviews, account deletion, POPIA duties, breach processes,
  operator contracts, and cross-border transfers remain owner-reviewed
  compliance responsibilities. Public launch proceeds only when the owner
  approves the final launch state.
- The initial launch market is South Africa. Users and provider-profile owners
  must be 18 or older.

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
  `Locked`, or `Closed`. The status source of truth and transitions are backend
  managed. Account owners may close their account; trusted operators may
  suspend, lock, reactivate, or close accounts. An operator may attach an
  optional status message to a non-active status for display to the account
  owner. Platform-staff administration is outside the initial app UI.
- Require account/profile owners and site users to be at least 18. Use an
  explicit 18+ declaration during account registration. The same 18+ gate
  applies to all site users and all profile categories. Provider
  registration additionally requires the existing manual therapist review.
  South African counsel must approve whether this assurance method is adequate
  before public launch.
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
  the user chooses to share the whole profile.
- Profile sharing uses one public/private toggle for the entire user Profile;
  it is not configured field-by-field. Shared Profile fields are access-controlled
  by that audience setting.
- Gender and race use curated lists. Race remains optional. Both lists include
  a `Prefer not to say` option; exact provider-curated values remain to be
  finalized.
- Profile fields and profile pictures are retained only for the active account
  life. Removing a field or picture deletes or revokes it, and account deletion
  removes the Profile and its data.
- Treat these fields, especially date of birth and race, as personal
  information. Define purpose, access, secure storage/serving, and deletion
  in the privacy design before collection.
- Every account has a backend-managed therapist flag (`therapist`, boolean).
  An account with `therapist=true` sees the Therapist Dashboard at the
  Therapists destination. It contains an Account view and a Profiles area
  where each provider profile has its own view. Billing and Stats are planned
  dashboard areas, with behavior and scope TBD.
- An account with `therapist=false` sees a `Register As Therapist` link at the
  Therapists destination, leading to the therapist registration flow. The flow
  asks for a Business Name or Personal Name; the backend stores the chosen
  value as the account's `AccountName`. The backend, not a client-only flag,
  is authoritative for therapist status and account name.
- Therapist registration requires a named trusted operator to review the
  submitted Business Name or Personal Name and supplied provider details
  outside the app. The review states are `Pending review`, `Approved`, and
  `Rejected`. Rejection includes a short reason for the applicant. Approval
  sets `therapist=true` through a trusted backend operation; therapist status
  and review history must not be settable directly by the account owner.
- Therapists can edit `AccountName` in the dashboard's Account view.
- A therapist can add one or more provider profiles under the account. Each
  profile uses `ProfileTitle` for its public title/name and has one primary
  massage classification: `Massage`, `Sensual Massage`,
  `Healing/Spiritual`, or `Sports`.
- A provider profile includes gender, suburb, public description, selected
  public phone/email contact details, photos, recurring operating hours,
  absence periods, and the 12-part massage-area state. The owner chooses
  which approved contact details are public.
- Publishing or republishing a profile requires explicit owner consent for all
  public personal information and profile photos. Pausing or deleting a profile
  removes or revokes that public profile presentation according to the
  publication lifecycle. Profile deletion requires confirmation.
- Favorites and in-system messages require authentication. Message
  participants must be signed-in users; message eligibility, blocking/report
  controls, retention, notifications, and moderation are open design work.

## Future scope requiring separate approval

- Shared multi-user access to a business account, additional sign-in
  providers, bookings, payments, platform-staff admin tools, and analytics
  products beyond Google Analytics 4.
- Any design or behavior not included in the initial implementation above.

## Open product decisions

- Decide remaining profile-detail presentation and profile reporting/takedown behavior.
