'use strict';
const StageTimeline=(function timelineCore(){
 const limit=10000;
 function time(value,duration){if(typeof value!=="number"||!Number.isFinite(value)||value<0||value>duration||value>86400)throw Error("Time must be within the song");return Math.min(duration,Math.round(value*1000)/1000)}
 function series(start,count,beats,bpm,duration){if(!Number.isInteger(count)||count<1||count>128||!Number.isFinite(beats)||beats<.25||beats>64||!Number.isFinite(bpm)||bpm<40||bpm>240)throw Error("Invalid repeat settings");const out=[];for(let i=0;i<count;i++)out.push(time(start+i*beats*60/bpm,duration));return out}
 function mapX(view,x,width,duration){if(!view||width<=view.gutter+view.right)return 0;return Math.min(duration,Math.max(0,view.start+Math.max(0,Math.min(1,(x-view.gutter)/(width-view.gutter-view.right)))*view.span))}
 function hit(view,x,y){if(!view?.markers)return null;for(let i=view.markers.length-1;i>=0;i--){const m=view.markers[i];if(x>=m.x-5&&x<=m.x+7&&y>=m.y&&y<=m.y+29)return m.cue}return null}
 function upper(cues,t){let a=0,b=cues.length;while(a<b){const m=(a+b)>>>1;if(cues[m].time<=t)a=m+1;else b=m}return a}
 function add(cues,items){if(cues.length+items.length>limit)throw Error("Cue limit reached (10,000)");return [...cues,...items].sort((a,b)=>a.time-b.time)}
 function replace(cues,old,next){if(!cues.includes(old))throw Error("Select an existing cue");return cues.map(c=>c===old?next:c).sort((a,b)=>a.time-b.time)}
 function marquee(view,a,b){const x0=Math.min(a.x,b.x),x1=Math.max(a.x,b.x),y0=Math.min(a.y,b.y),y1=Math.max(a.y,b.y);return [...new Set((view?.markers||[]).filter(m=>m.x>=x0&&m.x<=x1&&m.y+29>=y0&&m.y<=y1).map(m=>m.cue))]}
 function group(cues,selection){const set=new Set(selection),existing=new Set(cues);if(!set.size||[...set].some(c=>!existing.has(c)))throw Error("Select existing cues");return cues.filter(c=>set.has(c))}
 function offset(items,delta,duration,snap=null,anchor=items[0]){if(!items.length||!Number.isFinite(delta)||!Number.isFinite(duration)||duration<0||!items.includes(anchor))throw Error("Invalid group move");const lo=Math.min(...items.map(c=>c.time)),hi=Math.max(...items.map(c=>c.time)),end=Math.min(duration,86400);if(hi-lo>end)throw Error("Selection is longer than song");const desired=snap?snap(anchor.time+delta)-anchor.time:delta;if(!Number.isFinite(desired))throw Error("Invalid group offset");return Math.max(-lo,Math.min(end-hi,Math.round(desired*1000)/1000))}
 function move(cues,selection,delta,duration,duplicate=false){const items=group(cues,selection),shift=offset(items,delta,duration);if(!duplicate&&shift===0)return{cues,selection:items,delta:0};const end=Math.min(duration,86400),mapping=new Map(items.map(c=>[c,{...c,time:Math.max(0,Math.min(end,Math.round((c.time+shift)*1e9)/1e9))}]));const moved=items.map(c=>mapping.get(c));const next=duplicate?add(cues,moved):cues.map(c=>mapping.get(c)||c).sort((a,b)=>a.time-b.time);return{cues:next,selection:moved,delta:shift}}
 return {time,series,mapX,hit,upper,add,replace,marquee,group,offset,move,limit};
})();
if(typeof module!=='undefined')module.exports=StageTimeline;
