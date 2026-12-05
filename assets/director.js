'use strict';
const StageDirector=(function director(){
  const KEY="echoverse.stagedeck.packs.v1",LIMIT=24,MAX=2*1024*1024;
  function library(builtins,validate,storage){
    const packs=new Map(),protectedIds=new Set();let warning="",savedIds=new Set();
    for(const x of builtins){const p=validate(x);packs.set(p.id,p);protectedIds.add(p.id)}
    try{const raw=storage?.getItem(KEY);if(raw){if(raw.length>MAX)throw Error("Library exceeds size limit");const list=JSON.parse(raw);if(!Array.isArray(list)||list.length>LIMIT)throw Error("Invalid library");for(const x of list){try{const p=validate(x);if(p.id!=="legacy"&&!protectedIds.has(p.id)){packs.set(p.id,p);savedIds.add(p.id)}}catch{warning="Some saved packs were invalid and skipped"}}}}catch(e){warning="Pack storage unavailable: "+e.message}
    function persist(){try{if(!storage)throw Error("Storage unavailable");const candidates=[...packs.values()].filter(p=>!protectedIds.has(p.id)).sort((a,b)=>Number(savedIds.has(b.id))-Number(savedIds.has(a.id)));const kept=[],omitted=[];let size=2;for(const p of candidates){const n=JSON.stringify(p).length+(kept.length?1:0);if(size+n<=MAX){kept.push(p);size+=n}else omitted.push(p.name)}storage.setItem(KEY,JSON.stringify(kept));savedIds=new Set(kept.map(p=>p.id));warning=omitted.length?"Session-only (export backup): "+omitted.join(", "):"";return !omitted.length}catch(e){savedIds=new Set();warning="Pack storage unavailable: "+e.message;return false}}
    function install(raw){const p=validate(raw);if(p.id==="legacy"||protectedIds.has(p.id))throw Error("Reserved built-in pack ID");if(packs.has(p.id))throw Error("Pack ID already installed; use a different ID");if(packs.size-protectedIds.size>=LIMIT)throw Error("Library full (24 imported packs)");packs.set(p.id,p);persist();return {pack:p,saved:savedIds.has(p.id)}}
    function remove(id){if(protectedIds.has(id))throw Error("Built-in packs cannot be removed");if(!packs.delete(id))throw Error("Unknown installed pack");return persist()}
    return {packs,protectedIds,install,remove,warning:()=>warning};
  }
  function classify(key,pack){if(/^sample[1-8]$/.test(key))return 'Audio FX';if(/^fx[1-8]$/.test(key))return 'Effects';if(pack){const a=pack.pads[key]?.action;return ["scene","nextScene","clear"].includes(a)?"Scenes":a==="caption"?"Titles":"Effects"}return "12345678bjpv".includes(key)?"Scenes":"zxc".includes(key)?"Titles":"Effects"}
  function snap(t,bpm,offset,division=1){const period=60/bpm/division;return Math.max(0,offset+Math.round((t-offset)/period)*period)}
  function peaks(buffer,n=900){const out=new Float32Array(n);if(!buffer.length||!buffer.numberOfChannels)return out;for(let ch=0;ch<Math.min(buffer.numberOfChannels,8);ch++){const a=buffer.getChannelData(ch);for(let i=0;i<n;i++){const lo=Math.floor(i*a.length/n),hi=Math.min(a.length,Math.max(lo+1,Math.floor((i+1)*a.length/n)));let peak=0;const step=Math.max(1,Math.floor((hi-lo)/128));for(let j=lo;j<hi;j+=step)peak=Math.max(peak,Math.abs(a[j]));out[i]=Math.max(out[i],Math.min(1,peak))}}return out}
  function timeline(c,{w,h,duration,time,cues,pack,peaks,bpm,offset,zoom=1,selected=null,label=null,ghost=null}){
    const gutter=82,right=12,span=Math.max(.1,duration/zoom),start=Math.max(0,Math.min(duration-span,time-span*.5)),x=t=>gutter+(t-start)/span*(w-gutter-right);
    c.fillStyle="#0d1119";c.fillRect(0,0,w,h);c.font="12px system-ui";c.textBaseline="middle";c.fillStyle="#aeb9cc";
    const rows=["Waveform","Scenes","Effects","Titles","Audio FX"];rows.forEach((s,i)=>{let y=36+i*39;c.fillText(s,8,y+19);c.fillStyle=i%2?"#151d2a":"#121925";c.fillRect(gutter,y,w-gutter-right,37);c.fillStyle="#aeb9cc"});
    const step=span>180?30:span>60?10:span>20?5:span>8?2:1;
    for(let t=Math.ceil(start/step)*step;t<=start+span;t+=step){let xx=x(t);c.fillStyle="#445166";c.fillRect(xx,28,1,h-35);c.fillStyle="#aeb9cc";c.fillText(Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0"),xx+3,17)}
    const beat=60/bpm;if(span/beat<250)for(let t=offset+Math.ceil((start-offset)/beat)*beat;t<=start+span;t+=beat){c.fillStyle="#2e3949";c.fillRect(x(t),36,1,h-43)}
    if(peaks?.length){c.strokeStyle="#59c8d2";c.lineWidth=1;c.beginPath();for(let i=0;i<peaks.length;i++){const t=i/peaks.length*duration;if(t<start||t>start+span)continue;const xx=x(t),a=peaks[i]*16;c.moveTo(xx,55-a);c.lineTo(xx,55+a)}c.stroke()}else{c.fillStyle="#8391a6";c.fillText("Load audio to analyze waveform",gutter+8,55)}
    const colors={Scenes:"#b49cf5",Effects:"#e8b66d",Titles:"#69cbb9","Audio FX":"#79c5f8"};
    const markers=[];c.save();c.beginPath();c.rect(gutter,36,w-gutter-right,h-36);c.clip();for(const cue of cues){const end=cue.time+(cue.fx?.duration||(cue.sample?cue.sample.end-cue.sample.start:0));if(end<start||cue.time>start+span)continue;const row=cue.fx?.type==="title"?"Titles":classify(cue.key,pack),i=rows.indexOf(row),xx=x(cue.time),yy=36+i*39+4;c.fillStyle=colors[row];if(cue.fx||cue.sample){c.globalAlpha=.28;c.fillRect(xx,yy,Math.max(4,x(end)-xx),29);c.globalAlpha=1}c.fillRect(xx-2,yy,4,29);if(cue===selected){c.strokeStyle="#ffffff";c.lineWidth=2;c.strokeRect(xx-4,yy-1,8,31)}c.font="bold 10px system-ui";c.fillText((label?label(cue):cue.key.toUpperCase()).slice(0,26),xx+6,yy+12);if(cue.time>=start)markers.push({cue,x:xx,y:yy})}if(Number.isFinite(ghost)){c.fillStyle="#ffffff";c.fillRect(x(ghost),36,2,h-42)}c.restore();
    c.fillStyle="#ffdc8c";c.fillRect(x(time),25,2,h-30);return {start,span,gutter,right,markers};
  }
  return {library,classify,snap,peaks,timeline};
})();
if(typeof module!=='undefined')module.exports=StageDirector;
