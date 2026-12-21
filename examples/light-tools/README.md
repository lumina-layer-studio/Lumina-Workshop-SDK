# Lumina Light Tools Prototype

Two frontend-only Workshop API v1 prototypes aligned with Lumina Workshop SDK v1.1.0:
- frame-maker: parameterized artwork frame SVG.
- clicker: full-color mechanical switch clicker SVG.

Both are static and dependency-free. Production packaging should replace the fallback postMessage handoff with connectWorkshop, declare image.pick/handoff.image, and pass svgBytes plus recommendedTotalThicknessMm. No backend.tasks or proposed materials.import is used.

Run either ui/index.html from a static server. Download SVG works locally; handoff emits lumina:handoff.image for a host bridge.
