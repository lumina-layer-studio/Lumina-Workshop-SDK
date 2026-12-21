export function asciiStl(name, triangles) {
  const out = ['solid ' + name];
  for (const [a,b,c] of triangles) {
    const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
    const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    out.push(' facet normal '+n.join(' '),'  outer loop', '   vertex '+a.join(' '),'   vertex '+b.join(' '),'   vertex '+c.join(' '),'  endloop',' endfacet');
  }
  out.push('endsolid '+name);
  return out.join('\n')+'\n';
}
export function watertight(stl) {
  const vs=[...stl.matchAll(/vertex\s+([^\n]+)/g)].map(m=>m[1].trim().split(/\s+/).map(Number));
  if(vs.length<3 || vs.length%3) return false;
  const edges=new Map(), key=p=>p.map(x=>x.toFixed(6)).join(',');
  let volume=0;
  for(let i=0;i<vs.length;i+=3){
    const [a,b,c]=[vs[i],vs[i+1],vs[i+2]];
    const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
    const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    if(Math.hypot(...n)<1e-9) return false;
    volume+=(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))/6;
    for(const [x,y] of [[a,b],[b,c],[c,a]]) { const f=key(x)+'>'+key(y), r=key(y)+'>'+key(x); if(edges.has(r)) edges.delete(r); else edges.set(f,true); }
  }
  return edges.size===0 && volume>1e-6;
}