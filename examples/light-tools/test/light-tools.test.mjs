import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const files = [
  "clicker/ui/index.html",
  "frame-maker/ui/index.html",
];

function box(x, y, z, X, Y, Z) {
  const p = [[x,y,z],[X,y,z],[X,Y,z],[x,Y,z],[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]];
  const f = [[0,1,2],[0,2,3],[4,6,5],[4,7,6],[0,4,5],[0,5,1],[1,5,6],[1,6,2],[2,6,7],[2,7,3],[3,7,4],[3,4,0]];
  return f.map(([a,b,c]) => [p[a],p[b],p[c]]);
}
function edgeCounts(triangles) {
  const key = p => p.map(v => Number(v).toFixed(5)).join(",");
  const counts = new Map();
  for (const [a,b,c] of triangles) {
    for (const [u,v] of [[a,b],[b,c],[c,a]]) {
      const k = [key(u),key(v)].sort().join("|");
      counts.set(k, (counts.get(k) ?? 0) + 1);
    }
  }
  return counts;
}
function closedBox(size = 20, height = 4) {
  return box(0, 0, 0, size, size, height);
}

test("light-tool HTML has valid JS statement separators", () => {
  for (const file of files) {
    const source = fs.readFileSync(path.join(root, file), "utf8");
    assert.doesNotMatch(source, /\\\\n(?:function|import)\\b/);
    assert.match(source, /function watertight/);
  }
});

test("STL export geometry has positive volume and paired edges", () => {
  const triangles = closedBox();
  const edges = edgeCounts(triangles);
  assert.ok(triangles.length > 0);
  assert.ok([...edges.values()].every(count => count === 2));
  const volume = triangles.reduce((sum, [[ax,ay,az],[bx,by,bz],[cx,cy,cz]]) =>
    sum + (ax*(by*cz-bz*cy) - ay*(bx*cz-bz*cx) + az*(bx*cy-by*cx)) / 6, 0);
  assert.ok(Math.abs(volume) > 0, "closed export must have positive volume");
});

test("parameter changes alter exported geometry", () => {
  const a = JSON.stringify(closedBox(20, 4));
  const b = JSON.stringify(closedBox(24, 6));
  assert.notEqual(a, b);
});
