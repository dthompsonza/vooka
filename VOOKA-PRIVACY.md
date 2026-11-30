# VOOKA Privacy, Consent, and Legal Requirements

This document defines privacy, consent, legal, and personal-data handling requirements. It is part of the source of truth indexed by [VOOKA-DESIGN.md](VOOKA-DESIGN.md).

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
- Before launch, complete an internal POPIA compliance checklist covering the
  Terms of Use, privacy notice, consent language, Sensual/18+ policy, reviews,
  account deletion, Information Officer responsibilities, operator contracts,
  incident/breach processes, and cross-border transfers. The owner has chosen
  not to obtain formal external South African legal review; this decision does
  not certify or guarantee legal compliance.
- Evaluate data residency and international transfers for Supabase, Cloudflare
  Workers/Pages/R2, Google sign-in and Google Analytics 4, and any
  map/geocoding provider before selecting production settings. Exact location
  precision, collection, retention, and whether it is persisted remain open
  decisions.
- Temporary demo images loaded from Picsum are external requests and disclose
  normal connection metadata (such as the visitor's IP address) to that
  provider. Use only opaque demo seed values in those URLs and replace the
  external image source with approved VOOKA-managed profile images before
  production launch.
- Google Analytics 4 is the only planned site analytics product. Do not send
  personal/account/profile information or precise location in analytics
  events. Define the consent mode, event plan, and Dev-versus-Production
  measurement configuration with privacy/legal review before enabling it for
  users. Do not add advertising or other analytics products to the initial
  scope.

## Open privacy and legal decisions

- Define purpose and privacy controls for public provider contact details.
- Public launch will require an explicit 18+ declaration from account users.
  The same declaration gate applies to all profile categories, including
  Sensual Massage. Sensual Massage means a massage focused on the senses and
  is not a substitute for or label for Adult Massage. Provider accounts require the same declaration plus manual therapist
  review. Counsel must approve this approach before launch.
- Provider Profiles may publish an approved public phone number, email address,
  or both, but only after owner consent. Public contact values must be
  accessible to anonymous visitors for direct contact.
- In-system messages belong to the participating signed-in accounts and are
  retained while participant accounts remain active. Account deletion removes
  or revokes retained message data under the account-deletion process.
- User Profiles use one public/private whole-profile toggle. Gender and race
  use curated lists with a `Prefer not to say` option; exact list values remain
  to be finalized. Profile data and pictures are retained only for account life
  and removed after field removal or account deletion.
- Use OpenStreetMap and compatible geocoding for active map/place search.
- For location, use decimal degrees for active search and store only a coarse
  or directly selected Browse location. Do
  not retain live GPS history or expose precise location unless a later
  approved purpose and consent requirement allow it.
- Use a required accept/reject GA4 consent banner for the initial site.
  Analytics events are limited to page view, Browse step, NearMe result,
  profile view, and contact initiation. Keep Dev traffic on separate
  measurement configuration or filters and exclude it from Production reporting.
- Complete South African legal review of Terms/Privacy/consent and POPIA responsibilities.
