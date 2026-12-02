# Node Generation and Selection Design

This document defines the shared, reproducible way to generate VOOKA node
locations and select nearby nodes. The same algorithm and grid definition must
be used by the UI client, helper applications, and server-side tools. Node
generation is separate from fetching node/profile data from the API.

## Coverage area and grid

The initial coverage area is the rectangular bounding box used by
`test1 (with waypoint download).html`:

| Corner | Latitude | Longitude |
| --- | ---: | ---: |
| North-west | -22.05 | 16.24 |
| North-east | -22.05 | 33.04 |
| South-west | -34.85 | 16.24 |
| South-east | -34.85 | 33.04 |

These are WGS 84 decimal-degree coordinates. The rectangle is a generation
boundary, not a political or coastline boundary; generated points can fall
outside South African land areas.

The canonical grid has a nominal 5 km spacing:

- Latitude spacing is `5 / 111` degrees.
- Longitude spacing is `5 / (111 * cos(northLatitude))` degrees, where the
  cosine input is in radians. This copies the source algorithm's fixed
  longitude step, calculated at the north edge of the box.
- The north-west corner is the grid origin. Rows proceed south and columns
  proceed east. Include a point only when it remains within the inclusive
  bounding box; do not force additional points onto the south or east edges.
- Compute each coordinate from integer row and column indexes rather than
  repeatedly adding or subtracting floating-point steps. This preserves the
  source grid while avoiding accumulated rounding drift between languages.
- Grid spacing is approximate, not a guarantee of exactly 5 km between all
  adjacent points. In particular, the fixed longitude step makes east-west
  spacing decrease toward the south.

## Node identity and shape

Each generated node has:

```text
NodeID: integer
NodeLoc:
  lat: decimal degrees
  lon: decimal degrees
```

Coordinates are calculated at full double precision. Round to six decimal
places only for display or CSV export, as in the source file; do not use
rounded display coordinates for distance filtering.

Assign IDs in row-major order, starting at 1: north-to-south rows, and within a
row west-to-east columns. The ID is the grid position, not a sequential number
within a filtered result. For a fixed, versioned grid definition:

```text
NodeID = rowIndex * columnCount + columnIndex + 1
```

Filtering must preserve these IDs. A grid-boundary, spacing, or origin change
changes the grid definition and must be versioned and coordinated with any
persisted/API node data; clients and servers must not silently use different
versions.

## Operations

### Generate all nodes

`generateNodes(boundary)` validates the rectangular boundary and returns every
node in row-major order. The initial operation uses the South Africa bounding
box and 5 km grid above.

### Find nodes near a GPS point

`getNodesWithinDistance(point, distanceKm, boundary)` returns the generated
nodes whose distance from `point` is less than or equal to `distanceKm`.
Returned nodes remain in row-major order and retain their all-grid `NodeID`.
The center point must be within the inclusive bounding box. The search circle
is clipped implicitly by the box because only nodes generated inside the box
are considered.

Distance uses the Haversine formula and the same mean Earth radius as the
source file, `6371 km`:

```text
a = sin²((lat2 - lat1) / 2)
    + cos(lat1) * cos(lat2) * sin²((lon2 - lon1) / 2)
c = 2 * atan2(sqrt(a), sqrt(1 - a))
distanceKm = 6371 * c
```

Convert all degree inputs to radians before evaluating the formula. Include a
node when `distanceKm <= requestedDistanceKm`. A zero-kilometre radius is valid
and returns only a node at the exact center, if one exists.

## Validation and errors

- Require finite coordinates and a finite, non-negative distance.
- Require the center point to be within the inclusive configured boundary.
- Require valid geographic ranges (latitude -90 through 90, longitude -180
  through 180) and a non-degenerate rectangular boundary. The initial South
  Africa boundary is north-up, west-to-east, and has horizontal and vertical
  edges.
- Invalid arguments or boundary configuration are errors, not an empty result.
  An empty list is a valid result when no generated node is within the radius.
- Keep the radius unit explicit as kilometres. Do not mix it with metres used
  by map-drawing APIs.

## Source algorithm and implementation notes

The source HTML defines `validateBoundary`, `CalculateWaypoints`, and
`haversineDistance`. `CalculateWaypoints` generates a 5 km nominal
latitude/longitude grid and optionally filters it by Haversine distance. Its
CSV export assigns sequential IDs to the complete grid and exports coordinates
to six decimal places. The map, menu, markers, and CSV-download code are
presentation/export concerns and are not part of node generation.

The shared design makes these source behaviors explicit and corrects
implementation hazards: a zero radius is not mistaken for “no filter,” query
points are validated against the boundary, and IDs are based on grid position
so filtered lists and independent implementations identify the same nodes.
The source's 5 km grid supersedes the earlier approximate 10 km spacing in the
NodeService notes.

## Use in NodeService

For NearMe, resolve a real search location first. Then call
`getNodesWithinDistance` using the selected location and search radius, and
request node data for the returned `NodeID` values according to the
NodeService flow in [VOOKA-TECHNICAL.md](VOOKA-TECHNICAL.md). Do not use a
guessed location if geolocation or manual selection fails. Keep node selection
local to the caller; this document specifies a reusable algorithm rather than
a new API route.

## Cross-platform test harness

Keep the verification harness separate from the production UI and API under
`rad/test-nodes/`.

- `index.html` is a standalone Leaflet page using the same bounding box and
  grid definition above. A **Generate 5 points** action replaces the current
  run with five randomly selected GPS points, uniformly sampled within the
  latitude/longitude ranges of the box. Show point numbers 1–5 on the map and
  in a five-row table below it.
- For each point, rank every generated node by Haversine distance. Display the
  point's GPS coordinates, closest and second-closest node IDs, and distances.
  Break exact distance ties by ascending `NodeID` so independent
  implementations choose the same order. Keep full precision in the
  calculations and JSON; display coordinates to six decimal places.
- Provide a JSON download action for the current run. The file records a
  schema version, grid/algorithm version, bounding box, and the five numbered
  points. Each point includes its coordinates and the expected first and
  second node IDs (and distances), providing explicit browser-generated
  expected results for the verifier.
- Put a standalone C# console verifier in the same folder, targeting .NET 10
  (the latest LTS target). It accepts the exported JSON path, validates its
  schema and grid version, independently generates the canonical grid and
  recalculates the nearest two nodes for each point. Compare node IDs with the
  JSON expectations and report each point in green when both IDs match or red
  when either differs; show expected and calculated IDs and distances.
- When launched without a JSON path, the verifier looks in the current user's
  Downloads folder for top-level `.json` files, lists them in filename order,
  and prompts the user to select one for verification. If no JSON files are
  found, report that clearly and exit with a nonzero status. Keep the existing
  explicit-path invocation available for scripted use.
- Return a nonzero process exit code for a mismatch or invalid input, and zero
  only when all five point results match. Invalid files and unsupported grid
  versions must be reported as errors, not treated as matching results.
- Do not add a production API dependency or reuse the browser's calculated
  answers in the C# calculation. The purpose is to detect algorithm or
  precision drift between independent JavaScript and .NET implementations.
