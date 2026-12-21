# Lumina Light Tools Prototype (v0.2)

Two frontend-only Workshop API v1 modules aligned with SDK v1.1.0:
- **frame-maker** exports a closed ASCII STL frame mesh from length/width/thickness/frame-width parameters. The mesh is watertight for the four rails plus shallow backing plate; slot-gap, back-groove and hanger-hole fields are surfaced for the next geometry increment.
- **clicker** exports a closed ASCII STL base and keycap prototype, with configurable footprint, keycap size/height and MX tolerance field. The current minimum increment uses closed boxes; the true 14×14 mm MX cross socket/click tabs remain an explicit follow-up.
- SVG/PNG handoff remains host-owned: modules call the native SDK bridge when available and do not use `postMessage` as the formal path.

## Current validation boundary
- Static HTML/JS only; no backend.tasks or proposed materials.import.
- STL exports are deterministic and downloadable locally.
- The frame rail/base geometry is closed at the triangle level. It has not yet been checked in a slicer or physical print.
- Clicker MX socket and latch geometry are not yet physically validated.
- Three.js preview and real `.3mf` packaging are planned next; current output is ASCII STL.
- Run either `ui/index.html` from a static server.