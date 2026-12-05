'use strict';
const StageTransitions=(function transitionEngine(){
 const catalog=[
  ["fade","Fade through color"],["wipe-left","Reveal left to right"],["wipe-right","Reveal right to left"],
  ["wipe-up","Reveal bottom to top"],["wipe-down","Reveal top to bottom"],["iris","Iris reveal"],
  ["glitch","Signal glitch"],["flash","Flash reveal"]
 ];
 const types=new Set(catalog.map(x=>x[0])),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
 function validate(raw){
  if(!raw||!types.has(raw.type))throw Error("Unknown transition type");
  const label=raw.label??catalog.find(x=>x[0]===raw.type)[1],color=raw.color??"#000000",duration=raw.duration??.9,intensity=raw.intensity??1;
  if(typeof label!=="string"||!label.trim()||label.length>48||typeof color!=="string"||!/^#[0-9a-f]{6}$/i.test(color))throw Error("Invalid transition label or color");
  if(typeof duration!=="number"||!Number.isFinite(duration)||duration<.15||duration>6||typeof intensity!=="number"||!Number.isFinite(intensity)||intensity<.05||intensity>1)throw Error("Transition duration must be 0.15–6 seconds and intensity 0.05–1");
  return{type:raw.type,label:label.trim(),color:color.toLowerCase(),duration,intensity};
 }
 function defaults(){return[
  validate({type:"fade",label:"Fade to black",color:"#000000",duration:.8}),
  validate({type:"wipe-left",label:"Cyan wipe",color:"#64e4f5",duration:.9}),
  validate({type:"wipe-right",label:"Crimson wipe",color:"#f05269",duration:.9}),
  validate({type:"wipe-up",label:"Obsidian reveal",color:"#090d18",duration:.85}),
  validate({type:"wipe-down",label:"Gold reveal",color:"#f2be6a",duration:.85}),
  validate({type:"iris",label:"Obsidian iris",color:"#000000",duration:1.1}),
  validate({type:"glitch",label:"Signal glitch",color:"#64e4f5",duration:.7}),
  validate({type:"flash",label:"Gold flash",color:"#fff1cf",duration:.45,intensity:.8})
 ]}
 function bank(raw){const rows=Array.isArray(raw)?raw:raw?.presets;if(!Array.isArray(rows)||rows.length!==8)throw Error("Transition bank must contain exactly eight presets");return rows.map(validate)}
 function key(k){return k==="tr"}
 function add(list,definition,time,seed=0){if(!Array.isArray(list)||!Number.isFinite(time)||time<0)throw Error("Invalid transition event");list.push({transition:validate(definition),time,seed:Number.isSafeInteger(seed)?seed:0});if(list.length>64)list.splice(0,list.length-64);return list.at(-1)}
 function active(list,time){return list.filter(e=>e&&Number.isFinite(e.time)&&e.transition&&time>=e.time&&time-e.time<e.transition.duration)}
 function reconstruct(cues,time){const rows=[];for(const c of cues){if(c.time>time)break;if(key(c.key))add(rows,c.transition,c.time,c.seed??0)}return active(rows,time)}
 function progress(event,time){if(!event||!event.transition||!Number.isFinite(time))return 1;return clamp((time-event.time)/event.transition.duration)}
 function eased(event,time){const p=progress(event,time);return p*p*(3-2*p)}
 function noise(seed,n){const x=Math.sin((seed+1)*127.1+(n+1)*311.7)*43758.5453;return x-Math.floor(x)}
 function render(ctx,w,h,list,time,{gentle=false}={}){
  if(!ctx||!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)return 0;
  const rows=active(list,time);
  for(const event of rows){
   const tr=validate(event.transition),p=eased(event,time),alpha=tr.intensity*(1-p);if(alpha<=0)continue;
   ctx.save();ctx.fillStyle=tr.color;ctx.globalAlpha=gentle?Math.min(.72,alpha):alpha;
   if(tr.type==="fade")ctx.fillRect(0,0,w,h);
   else if(tr.type==="wipe-left")ctx.fillRect(w*p,0,w*(1-p),h);
   else if(tr.type==="wipe-right")ctx.fillRect(0,0,w*(1-p),h);
   else if(tr.type==="wipe-up")ctx.fillRect(0,0,w,h*(1-p));
   else if(tr.type==="wipe-down")ctx.fillRect(0,h*p,w,h*(1-p));
   else if(tr.type==="iris"){ctx.beginPath();ctx.rect(0,0,w,h);ctx.arc(w/2,h/2,Math.hypot(w,h)*.56*p,0,Math.PI*2,true);ctx.clip("evenodd");ctx.fillRect(0,0,w,h)}
   else if(tr.type==="glitch"){
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<18;i++){const y=noise(event.seed,i)*h,x=noise(event.seed+31,i)*w,bw=w*(.08+noise(event.seed+67,i)*.48),bh=Math.max(2,h*(.004+noise(event.seed+103,i)*.025));ctx.fillStyle=i%3===0?"#ffffff":tr.color;ctx.globalAlpha=(gentle?.18:.65)*(1-p)*tr.intensity;ctx.fillRect(x,y,bw,bh)}
   }else if(tr.type==="flash"){ctx.fillStyle="#ffffff";ctx.fillRect(0,0,w,h)}
   ctx.restore();
  }
  return rows.length;
 }
 return{catalog,validate,defaults,bank,key,add,active,reconstruct,progress,eased,render};
})();
if(typeof module!=="undefined")module.exports=StageTransitions;
