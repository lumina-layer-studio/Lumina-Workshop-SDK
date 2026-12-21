# Lumina Light Tools Prototype (v0.2)

Two frontend-only Workshop API v1 modules aligned with SDK v1.1.0:
- **frame-maker** exports a closed ASCII STL frame mesh from length/width/thickness/frame-width parameters. The mesh is watertight for the four rails plus shallow backing plate; slot-gap, back-groove and hanger-hole fields are surfaced for the next geometry increment.
- **clicker** exports a closed ASCII STL base and keycap prototype, with configurable footprint, keycap size/height and MX tolerance field. The base now has a parameterized 14×14 mm central through-opening with 0.20–0.30 mm click-fit tolerance field and a closed four-rail perimeter; the exact switch-specific cross/tab profile still needs physical gauge validation.
- SVG/PNG handoff remains host-owned: modules call the native SDK bridge when available and do not use `postMessage` as the formal path.

## Current validation boundary
- Static HTML/JS only; no backend.tasks or proposed materials.import.
- STL exports are deterministic and downloadable locally.
- The frame rail/base geometry is closed at the triangle level. It has not yet been checked in a slicer or physical print.
- Clicker MX socket and latch geometry are not yet physically validated.
- A dependency-free wireframe fallback and optional Three.js CDN live preview are included; parameter changes rebuild the preview. Production packaging must vendor and lock Three.js instead of relying on the CDN. Delivery is ASCII STL; `.3mf` packaging is not implemented.
- Run either `ui/index.html` from a static server.

## STL topology gate
Before download, each module parses its ASCII STL triangles, normalizes endpoints, and requires every undirected edge to occur exactly twice. The UI shows PASS/FAIL and blocks failed exports. This is a lightweight watertight-topology check only; it does not replace slicer validation or a physical print.


## Workshop v3 module entry
The v3 manifests now point to `ui/main.js`; each module exports `activate(host, signal)`, `mount(slot, container, toolbar)`, and `dispose()`. Shared geometry/STL code lives in `examples/light-tools/shared/`. `node --test test/light-tools.test.js` currently documents the known geometry boundary: the legacy four-rail frame composition is rejected by the undirected-edge validator and must be replaced by a single-shell manifold before release.
