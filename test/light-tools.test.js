import test from 'node:test';
import assert from 'node:assert/strict';
import frame from '../examples/light-tools/frame-maker/manifest.json' with {type:'json'};
import click from '../examples/light-tools/clicker/manifest.json' with {type:'json'};
import {frameShell,boxTriangles,frameParameters,clickerParameters} from '../examples/light-tools/shared/geometry.js';
import {asciiStl,watertight} from '../examples/light-tools/shared/stl.js';
const vol=ts=>ts.reduce((s,[[ax,ay,az],[bx,by,bz],[cx,cy,cz]])=>s+(ax*(by*cz-bz*cy)-ay*(bx*cz-bz*cx)+az*(bx*cy-by*cx))/6,0);
test('manifests use v3 capabilities',()=>{for(const m of [frame,click]){assert.equal(m.manifestVersion,3);assert.equal(m.nativeApi.min,'1.0.0');assert.deepEqual(m.requiredCapabilities,['ui','workflow/1']);}});
test('real frame module geometry is watertight and positive',()=>{const s=asciiStl('frame',frameShell({width:120,height:90,depth:8}));assert.equal(watertight(s),true);assert.ok(vol(frameShell({width:120,height:90,depth:8}))>0);});
test('reversed triangle is rejected',()=>{const t=boxTriangles(0,0,0,10,10,4);t[0]=[t[0][0],t[0][2],t[0][1]];assert.equal(watertight(asciiStl('bad',t)),false);});
test('clicker base and keycap solids are watertight',()=>{const t=boxTriangles(0,0,0,30,30,4).concat(boxTriangles(6,6,4,24,24,12));assert.equal(watertight(asciiStl('clicker',t)),true);assert.ok(vol(t)>0)});

test('parameter contracts enforce product tolerances',()=>{assert.equal(frameParameters({width:120,height:90,depth:8,slotGap:.25,backGroove:2,hangerHole:4,stand:true}).stand,true);assert.throws(()=>frameParameters({width:120,height:90,depth:8,slotGap:.1}));assert.equal(clickerParameters({socket:14,tolerance:.25}).socket,14);assert.throws(()=>clickerParameters({socket:13,tolerance:.25}));});
