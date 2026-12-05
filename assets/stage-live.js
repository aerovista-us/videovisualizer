'use strict';
const StageLive=(function liveModule(){
 function create(){let pass=new WeakSet(),take=0,active=false,count=0,last=null;return{
 begin(){if(!active){active=true;take++;count=0;last=null}return take},
 end(){if(active){active=false;take++}},
 token(){return active?take:null},
 resetPass(){pass=new WeakSet()},
 record(cues,entry,position,duration,snap,token){if(!active||token!==take)return null;if(!Number.isFinite(position)||!Number.isFinite(duration)||duration<=0||position<0||position>duration||position>86400)throw Error("Invalid live cue time");if(cues.length>=10000)throw Error("Cue limit reached (10,000)");const raw=snap?snap(position):position;if(!Number.isFinite(raw))throw Error("Invalid snapped time");const cue={...entry,time:Math.min(duration,Math.max(0,Math.round(raw*1000)/1000))};pass.add(cue);count++;last=cue;return cue},
 skip(cue){return pass.has(cue)},
 forget(cue){if(pass.has(cue))pass.delete(cue);if(last===cue)last=null},
 status(){return {active,count,last}}
 }}
 return{create};
})();
if(typeof module!=='undefined')module.exports=StageLive;
