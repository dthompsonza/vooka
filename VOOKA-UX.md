# VOOKA Experience and Visual Design

This document defines the user experience, visual system, responsive behavior, and interaction details. It is part of the source of truth indexed by [VOOKA-DESIGN.md](VOOKA-DESIGN.md).

## Visual design

- Use Angular Material as the component and interaction foundation for all
  standard UI, including toolbars, menus, buttons, icon buttons, cards or
  surfaces, lists, form fields, selects, checkboxes, dialogs, snackbars, and
  progress indicators.
- Apply a custom Material theme on a black application background using muted
  primary colors: restrained blue, red, green, and other primary-derived
  accent colors rather than pastel or saturated-neon treatments. Prefer theme
  tokens and Material component variants over bespoke
  replacements for standard controls. Do not imitate a competing design system
  or add a separate component framework.
- Use `#9b67f5` for major page and section headings. Use white for all other
  text throughout the pages, including body copy, labels, links, and status
  text, while preserving the separately specified category-label treatment.
- Keep page panels, cards, and form surfaces dark charcoal against the black
  app background so white text remains legible; do not retain white card
  backgrounds beneath white text.
- Use slightly beveled/softly chamfered corners across cards, surfaces,
  controls, category bars, and badges. Target an approximately 8px corner
  radius for larger surfaces and a proportionally smaller radius for compact
  controls and badges. Avoid pill-shaped surfaces and highly rounded/capsule
  treatments. Profile tiles are square, with no border or rounded/beveled
  corners.
- Give all buttons, including Angular Material text, outlined, filled, and icon
  buttons, a more squared shape with a maximum 4px corner radius. Preserve
  their current size and touch targets; this change affects button corners,
  not the corner treatment for non-button surfaces.
- Maintain accessible contrast against the black background. Exact shade,
  contrast, and final theme-token values remain implementation decisions
  subject to visual review.
- In the initial UI prototype, show a persistent demo-mode notice wherever
  mock data is presented. Clearly identify sample locations and profiles as
  examples; do not imply that device location, sign-in, or live backend data is
  connected.
- Design mobile-first, then enhance the layout for tablets and desktop.
  Maintain accessible contrast, readable type, and touch-friendly controls.
- Each profile is an image-led tile with its tagline overlaid on the image.
  Profile tiles in a category grid have no borders or gaps between adjacent
  tiles. The surrounding grid grouping has 12px to 16px of internal padding
  on each side.
- Use stable, seeded `picsum.photos` images for mock provider profiles only.
  Give each mock profile an opaque, unique seed and reuse its image in
  discovery, Browse, and profile-detail views. These generic sample photos are
  not representations of real providers; replace them with owner-approved
  profile images before production use.
- Keep each tagline within its image tile's bounding box; wrap or clamp text
  as needed. Use smaller promotional tagline text (approximately
  `clamp(0.7rem, 1.8vw, 0.8rem)`) and maintain legibility over both light and
  dark image backgrounds. Profile names remain visible.
- Initially show promotional taglines on profile tiles. Start or restart a
  10-second inactivity timer on any page click or scroll. After 10 seconds
  without either event, fade all rendered profile taglines to invisible over
  an independently chosen duration for each profile, randomly selected once
  when that profile is rendered from 3.5 to 7.5 seconds. Any click or scroll
  during the timer or fade restores all taglines over 300ms and restarts the
  timer. On desktop, hovering over any profile tile or category heading also
  restores all taglines over 300ms and restarts the timer. Repeat this
  reveal-then-fade cycle while the page remains open. Keep tagline text in the
  accessibility tree; the visibility effect is visual only.
- Display categories as full-width colored bars on small screens and within a
  centered 800px-wide area on larger screens. Each category has a distinct,
  slightly brighter and more vibrant muted-primary background. Use blue
  `#789fc1`, muted red `#c47d77`, green `#81ad8d`, and purple `#a18dbc` as the
  category colors. In each category bar, show the category description and
  profile count as one continuous text field, formatted as
  `Category description - ProfileCount`, for example `Massage - 5`. Left-align
  the text always within the bar's inner content area. Use bold white text at
  approximately 1.15rem with a subtle dark-gray text shadow and no text outline.
  Do not use a separate profile-count badge or place the title and count at
  opposite ends. The text may wrap naturally at narrow widths if it cannot fit,
  and the bar must retain the full touch target at least 44px high. The entire
  category header is the accessible expand/collapse control; do not show a plus,
  chevron, or separate expand/collapse icon. On desktop devices with a mouse,
  hovering over the category header shows a zoom-in cursor while its category
  is collapsed and a zoom-out cursor while expanded. Apply these cursor states
  only to the category header. Category bars use the shared slightly beveled
  corner treatment and keep a full touch target at least 44px high.
- Expanding a category inserts its profiles directly beneath that category
  bar, before the next category bar. Multiple categories may remain expanded.
- Add 12px to 16px of padding around each expanded profile grouping. Adjacent
  profile tiles remain flush with no gap between them.
- On the discovery page, do not show the eyebrow text `MASSAGE, ON YOUR TERMS`,
  the heading `Find a massage profile near you`, or its supporting
  `Explore local providers...` introduction. Keep the discovery page focused
  on the location control and category/profile content.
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

- Review final theme shades and contrast, including the specified heading and
  body-text colors.
- Define validation and user feedback for malformed `stateString` values.
- Decide new-profile operating-hours defaults, schedule timezone, and how absence boundaries align with 30-minute intervals.
