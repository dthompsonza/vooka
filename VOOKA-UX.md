# VOOKA Experience and Visual Design

This document defines the user experience, visual system, responsive behavior, and interaction details. It is part of the source of truth indexed by [VOOKA-DESIGN.md](VOOKA-DESIGN.md).

## Visual design

- Use Angular Material as the component and interaction foundation for all
  standard UI, including toolbars, menus, buttons, icon buttons, cards or
  surfaces, lists, form fields, selects, checkboxes, dialogs, snackbars, and
  progress indicators.
- Apply a custom Material theme built on the product's pastel pink and blue
  palette. Prefer theme tokens and Material component variants over bespoke
  replacements for standard controls. Do not imitate a competing design system
  or add a separate component framework.
- Keep exact colors and theme roles open for visual review; propose
  mobile-first design directions before choosing final color tokens.
- In the initial UI prototype, show a persistent demo-mode notice wherever
  mock data is presented. Clearly identify sample locations and profiles as
  examples; do not imply that device location, sign-in, or live backend data is
  connected.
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

## NearMe and Browse entry behavior

- Launch the discovery flow through a `NearMe` option.
- Initialize NearMe from the user's current location when available.
- When location cannot be determined, do not show guessed or geolocation-based
  profile results. Tell the user to choose a location manually or choose
  `Browse`.
- Manual Browse remains available regardless of location permission and is a
  separate GPS-independent hierarchical flow.

## Responsive layout and image constraints

- **Phones:** Show two profile tiles per row.
- **Tablets:** Show three or four tiles per row, depending on available width.
- **Larger screens (laptops/desktops):** Show about five tiles per row.
- The profile content area is centered and no wider than 800 CSS pixels on any
  viewport. Tiles have no padding or spacing between them.
- Preserve a fluid grid at intermediate widths and size images to fill their
  tiles without overflow. Taglines must not overflow their tiles. Exact
  breakpoints are an implementation decision.

## Browse flow

- Start with a visible list of provinces rather than a province dropdown.
- Selecting Province, City/Town/Place, and Area/Suburb activates persistent
  filter controls across the top of the Browse experience. The filters appear
  in hierarchy order: Province, then City/Town/Place, then Area/Suburb.
- Area/Suburb choices are labeled under a visible location grouping. The
  grouping represents the wider place used to organize more granular suburbs.
- Once all filters are selected, render matching profiles as a table grid.
  Desktop layouts may use table columns; smaller layouts preserve the same
  fields in a mobile-readable table/card treatment.
- Profile rows show Name, Classification, Gender icon, Suburb, and Distance.
- The current-location control remains at the top of Browse. It defaults to
  the browser's resolved GPS location and can be changed by direct user action
  or place selection.
- The location is set at Browse page load or by direct user action only.
  If the set location is more than 5 km from the user's latest GPS location,
  style the location filter with a light-red background to prompt the user to
  refresh their browser; do not silently replace the selected location.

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

## Open experience and visual decisions

- Review mobile-first pastel pink/blue visual directions and settle exact colors, contrast, and design tokens.
- Define validation and user feedback for malformed `stateString` values.
- Decide new-profile operating-hours defaults, schedule timezone, and how absence boundaries align with 30-minute intervals.
