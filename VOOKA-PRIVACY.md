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

## Open privacy and legal decisions

- Define purpose, sharing controls, access, retention, and deletion for user Profile fields and profile pictures, and privacy controls for public provider contact details.
- Decide location precision/retention and the Google Analytics 4 events, consent behavior, and environment setup.
- Complete South African legal review of Terms/Privacy/consent and POPIA responsibilities.
