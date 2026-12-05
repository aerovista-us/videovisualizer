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
 return {time,series,mapX,hit,upper,add,replace,limit};
})();
if(typeof module!=='undefined')module.exports=StageTimeline;
