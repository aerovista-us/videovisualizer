'use strict';
const StageElements=(function elementEngine(){
 const catalog=[
 ["tunnel","Hyperspace tunnel","Perspective rings with a traveling vanishing point", "#70e9ff", .68, 12],
 ["laser","Laser fan","Sweeping luminous beams", "#f4ba66", .45, 9],
 ["grid","Horizon grid","Perspective floor with scrolling depth", "#65dce9", .55, 16],
 ["orbital","Orbital particles","Deterministic particle constellations", "#b6a4ff", .85, 72],
 ["equalizer","Radial equalizer","Circular audio-energy meter", "#69f0c4", .85, 48],
 ["nebula","Nebula clouds","Layered slow-moving light fields", "#694cc7", .5, 6],
 ["shards","Crystal shards","Rotating geometric fragments", "#e8c18a", .7, 28],
 ["frame","Cinematic frame","Corner brackets and letterbox frame", "#e4c17d", .85, 4],
 ["spectrum","Spectrum ribbons","Layered flowing waveforms", "#4ed4fa", .7, 5],
 ["glyphs","Signal glyphs","Falling abstract digital symbols", "#9ce7a0", .6, 40]
 ];
 const types=catalog.map(x=>x[0]),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),TAU=Math.PI*2;
 const noise=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 function num(v,min,max,d){v=v??d;if(typeof v!=="number"||!Number.isFinite(v)||v<min||v>max)throw Error("Invalid element geometry");return v}
 function layer(l){const blend=l.blend??"source-over",motion=l.motion??"drift",accent=l.accent??"#ffffff";if(!["source-over","screen","lighter","multiply"].includes(blend)||!["none","drift","pulse","spin"].includes(motion)||typeof accent!=="string"||!/^#[a-f0-9]{6}$/i.test(accent))throw Error("Invalid element style");return{x:num(l.x,-1,2,.5),y:num(l.y,-1,2,.5),width:num(l.width,.05,3,1),height:num(l.height,.05,3,1),rotation:num(l.rotation,-360,360,0),detail:num(l.detail,0,1,.5),reactivity:num(l.reactivity,0,2,1),blend,motion,accent}}
 function preset(type){const p=catalog.find(a=>a[0]===type);if(!p)throw Error("Unknown element");return{type,color:p[3],opacity:p[4],count:p[5],speed:1,scale:1,...layer({accent:"#ffffff"})}}
 function render(c,l,t,W,H,energy,bass,{motion=true,gentle=true}={}){
  const low=motion?.22:1,react=clamp(bass*l.reactivity,0,1),time=t*l.speed*low,baseAlpha=l.opacity,detail=l.detail,n=Math.max(1,Math.min(160,Math.floor(l.count))),col=l.color,accent=l.accent;
  let spin=l.rotation*Math.PI/180,zoom=l.scale,dx=0,dy=0;if(l.motion==="drift"){dx=Math.sin(time*.35)*W*.025;dy=Math.cos(time*.27)*H*.025}if(l.motion==="pulse")zoom*=1+react*.13*low;if(l.motion==="spin")spin+=time*.13;
  c.save();c.translate(W*l.x+dx,H*l.y+dy);c.rotate(spin);c.scale(l.width*zoom,l.height*zoom);c.globalCompositeOperation=l.blend;c.fillStyle=c.strokeStyle=col;c.lineWidth=Math.max(1,2+detail*4);const alpha=v=>{c.globalAlpha=clamp(baseAlpha*v)};const r=Math.min(W,H);
  if(l.type==="tunnel"){for(let j=0;j<Math.min(n,32);j++){const z=((j/Math.min(n,32)+time*.16)%1+1)%1,q=.04+z*z,rad=r*.8*q*(1+react*.08);alpha(z*.8+.1);c.strokeStyle=j%3===0?accent:col;c.beginPath();const sides=6+Math.round(detail*6);for(let k=0;k<=sides;k++){let a=TAU*k/sides+time*.08,x=Math.cos(a)*rad,y=Math.sin(a)*rad*.72;k?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();c.stroke()}}
  if(l.type==="laser"){for(let j=0;j<Math.min(n,24);j++){const a=-Math.PI*.5+(j/Math.max(1,n-1)-.5)*Math.PI*1.5+Math.sin(time*.7+j*.17)*.17,originY=H*.43;alpha((gentle?.22:.42)*(1+react*.4));c.strokeStyle=j%4===0?accent:col;c.lineWidth=2+detail*7;c.beginPath();c.moveTo(0,originY);c.lineTo(Math.cos(a)*W*.85,originY+Math.sin(a)*H*1.4);c.stroke()}}
  if(l.type==="grid"){alpha(.85);const horizon=-H*.06,depth=H*.62,limit=Math.min(n,32);for(let j=-limit;j<=limit;j+=2){c.beginPath();c.moveTo(j*W*.012,horizon);c.lineTo(j*W*.12,horizon+depth);c.stroke()}for(let j=0;j<limit;j++){const z=((j/limit+time*.12)%1+1)%1,y=horizon+depth*z*z;alpha(.25+.65*z);c.beginPath();c.moveTo(-W*.65,y);c.lineTo(W*.65,y);c.stroke()}}
  if(l.type==="orbital"){for(let j=0;j<n;j++){const a=j*2.399963+time*(.12+noise(j)*.16),rad=r*(.05+.52*noise(j+400)),x=Math.cos(a)*rad,y=Math.sin(a)*rad*.58;alpha(.3+.65*noise(j+16));c.fillStyle=j%5===0?accent:col;c.beginPath();c.arc(x,y,2+noise(j+92)*6+react*3,0,TAU);c.fill()}}
  if(l.type==="equalizer"){const count=Math.min(n,120);for(let j=0;j<count;j++){const a=j/count*TAU-Math.PI*.5,inner=r*.24,outer=inner+r*(.025+.14*(.25+react)*Math.abs(Math.sin(j*.53+time*3)+Math.sin(j*.17-time)*.45));alpha(.55+.4*noise(j));c.strokeStyle=j%4===0?accent:col;c.lineWidth=2+detail*9;c.beginPath();c.moveTo(Math.cos(a)*inner,Math.sin(a)*inner);c.lineTo(Math.cos(a)*outer,Math.sin(a)*outer);c.stroke()}}
  if(l.type==="nebula"){for(let j=0;j<Math.min(n,12);j++){const x=(noise(j+2)-.5)*W*.9+Math.sin(time*.25+j)*W*.09,y=(noise(j+18)-.5)*H*.8,rad=r*(.22+noise(j+38)*.28),g=c.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,j%3===0?accent:col);g.addColorStop(1,(j%3===0?accent:col)+"00");alpha(.18+.1*react);c.fillStyle=g;c.fillRect(x-rad,y-rad,rad*2,rad*2)}}
  if(l.type==="shards"){for(let j=0;j<Math.min(n,80);j++){const x=(noise(j+1)-.5)*W*.95,y=((noise(j+8)+time*.025*(1+noise(j)))%1-.5)*H,a=time*.4+noise(j+3)*TAU,size=10+noise(j+5)*r*.075;c.save();c.translate(x,y);c.rotate(a);alpha(.25+.5*noise(j+99));c.fillStyle=j%4===0?accent:col;c.beginPath();c.moveTo(0,-size);c.lineTo(size*.55,0);c.lineTo(0,size);c.lineTo(-size*.45,0);c.closePath();c.fill();c.restore()}}
  if(l.type==="frame"){alpha(.7);const x=W*.45,y=H*.43,d=r*.085;c.lineWidth=3+detail*5;for(const sx of [-1,1])for(const sy of [-1,1]){c.beginPath();c.moveTo(sx*(x-d),sy*y);c.lineTo(sx*x,sy*y);c.lineTo(sx*x,sy*(y-d));c.stroke()}alpha(.35);c.fillRect(-W/2,-H/2,W,H*.055);c.fillRect(-W/2,H*.445,W,H*.055)}
  if(l.type==="spectrum"){for(let j=0;j<Math.min(n,12);j++){alpha(.25+.6*(j+1)/Math.min(n,12));c.strokeStyle=j%3===0?accent:col;c.lineWidth=2+detail*4;c.beginPath();for(let k=0;k<=100;k++){const x=(k/100-.5)*W,y=(j-Math.min(n,12)/2)*H*.035+Math.sin(k*.13+time*2+j*.4)*H*.09*(.6+react)+Math.cos(k*.05-time)*H*.03;k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}}
  if(l.type==="glyphs"){c.font="700 "+Math.round(14+detail*24)+"px monospace";c.textAlign="center";for(let j=0;j<n;j++){const x=(noise(j+2)-.5)*W,y=((noise(j+3)+time*.035*(1+noise(j)))%1-.5)*H;alpha(.18+.55*noise(j+4));c.fillStyle=j%5===0?accent:col;c.fillText(["01","10","<>","//","::","++","[]","∴"][j%8],x,y)}}
  c.restore()
 }
 return {catalog,types,layer,preset,render};
})();
if(typeof module!=='undefined')module.exports=StageElements;
