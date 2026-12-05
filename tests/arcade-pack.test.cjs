'use strict';
const assert=require('node:assert/strict'), p=require('../assets/arcade-pack.js');
assert.equal(p.fighters.length,5);assert.equal(p.arenas.length,4);assert.equal(p.cycle(p.arenas,'throne'),'rooftop');
let calls=0;const g={addColorStop(){}};const c=new Proxy({}, {get(t,k){if(k in t)return t[k];if(k==='createLinearGradient'||k==='createRadialGradient')return (...a)=>{assert.ok(a.every(Number.isFinite));return g};return (...a)=>{for(const x of a)if(typeof x==='number')assert.ok(Number.isFinite(x));calls++}},set(t,k,v){t[k]=v;return true}});
for(const a of p.arenas)p.drawArena(c,a.id,2,.8,{rain:true,frequency:new Uint8Array(512)});
for(const f of p.fighters)for(const m of p.moves)for(const side of [1,2])p.drawFighter(c,f.id,960,900,side,2,.8,{move:m,age:.25,active:true});
for(const m of p.moves)p.drawMove(c,m,2,.25,'#63e9ff',.7);p.bossOverlay(c,'timbr',.8);assert.ok(calls>1000);console.log('PASS: 4 arenas, 70 fighter/move/side combinations, 7 move effects; '+calls+' draw operations');
