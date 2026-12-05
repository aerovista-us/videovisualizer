'use strict';
const assert=require('node:assert/strict'),t=require('../assets/stage-transitions.js');
const presets=t.defaults();assert.equal(presets.length,8);assert.equal(t.bank({version:1,presets}).length,8);assert.equal(t.catalog.length,8);assert.equal(t.key('tr'),true);assert.equal(t.key('fx1'),false);
assert.throws(()=>t.bank(presets.slice(0,7)));assert.throws(()=>t.validate({type:'unknown'}));assert.throws(()=>t.validate({type:'fade',duration:7}));assert.throws(()=>t.validate({type:'fade',color:'red'}));assert.throws(()=>t.validate({type:'fade',intensity:2}));
const rows=[];t.add(rows,presets[0],2,9);assert.equal(t.active(rows,1).length,0);assert.equal(t.active(rows,2).length,1);assert.equal(t.active(rows,2.81).length,0);assert.equal(t.progress(rows[0],1),0);assert.ok(Math.abs(t.progress(rows[0],2.4)-.5)<1e-9);assert.ok(Math.abs(t.eased(rows[0],2.4)-.5)<1e-9);
const cues=[{time:1,key:'tr',transition:presets[1],seed:5},{time:1.5,key:'tr',transition:presets[2],seed:6},{time:4,key:'2'}];assert.deepEqual(t.reconstruct(cues,2).map(x=>x.seed),[5,6]);assert.equal(t.reconstruct(cues,3).length,0);
function context(){return{globalAlpha:1,fillStyle:'#000',calls:[],save(){this.calls.push(['save'])},restore(){this.calls.push(['restore'])},fillRect(...x){this.calls.push(['rect',...x,this.globalAlpha,this.fillStyle])},beginPath(){this.calls.push(['begin'])},rect(...x){this.calls.push(['pathRect',...x])},arc(...x){this.calls.push(['arc',...x])},clip(x){this.calls.push(['clip',x])}}}
for(const preset of presets){const c=context(),list=[];t.add(list,preset,0,13);assert.equal(t.render(c,1920,1080,list,0),1);assert.ok(c.calls.some(x=>x[0]==='rect'));assert.ok(c.calls.at(-1)[0]==='restore');assert.equal(t.render(c,1920,1080,list,preset.duration+.01),0)}
const wipe=context(),w=[];t.add(w,presets[1],0,0);t.render(wipe,100,50,w,.45);const wipeRect=wipe.calls.find(x=>x[0]==='rect');assert.ok(wipeRect[1]>0&&wipeRect[1]<100&&wipeRect[3]>0);
const iris=context(),ir=[];t.add(ir,presets[5],0);t.render(iris,100,50,ir,0);assert.ok(iris.calls.some(x=>x[0]==='clip'&&x[1]==='evenodd'));
const glitch=context(),gl=[];t.add(gl,presets[6],0,42);t.render(glitch,100,50,gl,.2);assert.ok(glitch.calls.filter(x=>x[0]==='rect').length>5);
console.log('PASS eight validated transition presets, timeline events, reconstruction, easing, safe bounds and renderer geometry');
