'use strict';
const StagePlugins = (function pluginCore(){
  const media=typeof StageMedia!=="undefined"?StageMedia:typeof require==="function"?require("./stage-media.js"):null;
  const elements=typeof StageElements!=="undefined"?StageElements:typeof require==="function"?require("./stage-elements.js"):null;
  const saga=typeof StageSaga!=="undefined"?StageSaga:typeof require==="function"?require("./stage-saga.js"):null;
  const colors=/^#[0-9a-f]{6}$/i, allowed=["gradient","stars","rain","rings","wave","bars","silhouette","text"],keys=["1","2","3","4","5","6","7","8","q","w","e","r","t","y","a","s","d","g","h","j","z","x","c","v","b","n","k","u","i","o","l","p"];
  function str(v,max){if(typeof v!=="string"||!v.trim()||v.length>max)throw Error("Invalid text");return v}
  function color(v){if(typeof v!=='string'||!colors.test(v))throw Error("Invalid color");return v}
  function num(v,min,max){if(typeof v!=="number"||!Number.isFinite(v)||v<min||v>max)throw Error("Invalid numeric setting");return v}
  function validate(x){
    if(!x||![1,2,3].includes(x.apiVersion)||x.kind!=="stagepack")throw Error("Unsupported stage pack API");
    if(!/^[a-z][a-z0-9-]{2,63}$/.test(x.id)||typeof x.id!=="string")throw Error("Invalid pack ID");
    if(typeof x.version!=="string"||!/^\d+\.\d+\.\d+$/.test(x.version))throw Error("Invalid pack version");
    if(!Array.isArray(x.layers)||!x.layers.length||x.layers.length>16)throw Error("Expected 1–16 layers");
    if(!Array.isArray(x.scenes)||!x.scenes.length||x.scenes.length>12)throw Error("Expected 1–12 scenes");
    const assets=x.apiVersion>=2?media.validateAssets(x.assets??[]):[];
    const out={kind:"stagepack",apiVersion:x.apiVersion,...(x.apiVersion>=2?{assets}:{}),id:x.id,version:x.version,name:str(x.name,80),description:str(x.description,300),layers:x.layers.map(l=>{
      if(!l||!allowed.includes(l.type)&&!(x.apiVersion>=2&&["image","sprite","kinetic"].includes(l.type))&&!(x.apiVersion>=3&&(elements.types.includes(l.type)||l.type==="saga")))throw Error("Unsupported layer type");
      return {type:l.type,color:color(l.color),opacity:num(l.opacity??1,0,1),speed:num(l.speed??1,0,4),count:num(l.count??32,1,160),text:["text","kinetic"].includes(l.type)?str(l.text,100):"",scale:num(l.scale??1,.25,3),...(["image","sprite","kinetic"].includes(l.type)?media.layer(l,assets):{}),...(elements.types.includes(l.type)?elements.layer(l):{}),...(l.type==="saga"?saga.validateLayer(l):{})};
    }),scenes:x.scenes.map(s=>{if(!s||Array.isArray(s.layers)&&(s.layers.length>16||new Set(s.layers).size!==s.layers.length))throw Error('Invalid scene layers');return ({name:str(s.name,80),background:color(s.background),accent:color(s.accent),caption:typeof s.caption==="string"?s.caption.slice(0,100):"",layers:Array.isArray(s.layers)?s.layers.map(i=>{if(!Number.isInteger(i)||i<0||i>=x.layers.length)throw Error("Invalid layer index");return i}):x.layers.map((_,i)=>i)})}),pads:{}};
    if(x.pads!==undefined&&(!x.pads||typeof x.pads!=="object"||Array.isArray(x.pads)))throw Error("Invalid pad map");
    for(const [key,v] of Object.entries(x.pads||{})){
      if(!keys.includes(key)||!v)throw Error("Unsupported pad key");
      if(!["pulse","caption","nextScene","scene","toggleLayer","clear","glitch","saga"].includes(v.action))throw Error("Unsupported action");
      const p={label:str(v.label,32),action:v.action};
      if(v.action==="saga"){if(x.apiVersion!==3||!out.layers.some(l=>l.type==="saga")||!saga.events.includes(v.event))throw Error("Invalid saga action");p.event=v.event}
      if(v.action==="caption")p.text=str(v.text,100);
      if(v.action==="scene"||v.action==="toggleLayer"){const n=v.action==="scene"?out.scenes.length:out.layers.length;if(!Number.isInteger(v.index)||v.index<0||v.index>=n)throw Error("Invalid action index");p.index=v.index}
      out.pads[key]=p;
    }
    return out;
  }
  function initial(){return{scene:0,hidden:[],caption:"",at:-100,pulseAt:-100,glitchAt:-100,saga:saga.initial()}}
  function action(pack,state,key,t){const p=pack.pads[key];if(!p)return false;
    const syncSaga=()=>{const l=pack.scenes[state.scene]?.layers.map(i=>pack.layers[i]).find(l=>l.type==="saga");if(l)saga.scene(state,l.mode)};
    switch(p.action){case"saga":saga.action(state,p.event,t);break;case"pulse":state.pulseAt=t;break;case"glitch":state.glitchAt=t;break;case"caption":state.caption=p.text;state.at=t;break;case"scene":state.scene=p.index;state.hidden=[];syncSaga();break;case"nextScene":state.scene=(state.scene+1)%pack.scenes.length;state.hidden=[];syncSaga();break;case"toggleLayer":state.hidden=state.hidden.includes(p.index)?state.hidden.filter(i=>i!==p.index):[...state.hidden,p.index];break;case"clear":Object.assign(state,initial());break}return true
  }
  const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
  function render(c,pack,state,t,energy,W=1920,H=1080,{gentle=true,motion=true,title="",artist="",bass=0,images=new Map()}={}){
    const scene=pack.scenes[state.scene]||pack.scenes[0],pulse=clamp(1-(t-state.pulseAt)*2),glitch=clamp(1-(t-state.glitchAt)*3);
    c.save();c.fillStyle=scene.background;c.fillRect(0,0,W,H);
    for(const i of scene.layers){if(state.hidden.includes(i))continue;const l=pack.layers[i],n=Math.floor(l.count),speed=l.speed,col=l.color;const time=t*speed;c.save();c.globalAlpha=l.opacity;c.fillStyle=c.strokeStyle=col;
      if(l.type==="saga")saga.render(c,l,state,t,W,H,energy,bass,{motion,gentle});
      if(elements.types.includes(l.type))elements.render(c,l,t,W,H,energy,bass,{motion,gentle});
      if(["image","sprite","kinetic"].includes(l.type))media.render(c,l,images.get(l.asset)?.img,t,W,H,bass);
      if(l.type==="gradient"){const g=c.createRadialGradient(W*.5,H*.45,0,W*.5,H*.45,W*.65);g.addColorStop(0,col);g.addColorStop(1,col+"00");c.fillStyle=g;c.fillRect(0,0,W,H)}
      if(l.type==="stars"||l.type==="rain"){for(let j=0;j<n;j++){const x=((j*137.51+Math.sin(j*2)*123)%W+W)%W,y=((j*89.73+time*(l.type==="rain"?450+j%5*60:18))%H+H)%H;c.globalAlpha=l.opacity*(.45+.5*Math.abs(Math.sin(j+time)));if(l.type==="rain"){c.beginPath();c.moveTo(x,y);c.lineTo(x-12*l.scale,y+50*l.scale);c.lineWidth=2;c.stroke()}else{c.beginPath();c.arc(x,y,(1+j%3)*l.scale,0,Math.PI*2);c.fill()}}}
      if(l.type==="rings"){for(let j=0;j<Math.min(n,12);j++){const radius=(90+j*42)*l.scale*(1+bass*.12+pulse*.08);c.beginPath();c.arc(W/2,H*.46,radius,time*.2+j, time*.2+j+Math.PI*1.7);c.lineWidth=2+j*.5;c.stroke()}}
      if(l.type==="wave"){c.beginPath();for(let j=0;j<=160;j++){const x=j*W/160,y=H*.65+Math.sin(j*.09+time*3)*70*l.scale*(.4+energy)+Math.sin(j*.24-time*2)*18*l.scale;if(j)c.lineTo(x,y);else c.moveTo(x,y)}c.lineWidth=4;c.stroke()}
      if(l.type==="bars"){for(let j=0;j<n;j++){const w=W/n,h=(.04+.17*Math.abs(Math.sin(j*.3+time*4))*(.4+energy))*H*l.scale;c.fillRect(j*w,H-h,Math.max(1,w-5),h)}}
      if(l.type==="silhouette"){for(let j=0;j<n;j++){const x=j*W/n,y=H*(.65-((j*37)%17)/100),w=W/n*.7;c.fillRect(x,y,w,H-y);if(j%3===0)c.fillRect(x+w*.4,y-40,w*.2,40)}}
      if(l.type==="text"){c.font="900 "+Math.round(54*l.scale)+"px system-ui";c.textAlign="center";c.textBaseline="middle";c.fillText(l.text,W/2,H*.24,W*.9)}
      c.restore();
    }
    c.textAlign="center";c.textBaseline="middle";c.fillStyle=scene.accent;
    const text=state.caption&&t-state.at<2?state.caption:scene.caption;
    if(text){c.font="900 112px system-ui";c.fillText(text,W/2,H*.48,W*.9)}
    c.globalAlpha=.8;c.font="700 34px system-ui";c.fillText(title,W/2,H*.88,W*.9);c.font="500 22px system-ui";c.fillText(artist,W/2,H*.93,W*.9);c.globalAlpha=1;
    if(pulse>0){c.fillStyle=scene.accent;c.globalAlpha=pulse*(gentle?.07:.24);c.fillRect(0,0,W,H)}
    if(glitch>0){c.globalAlpha=glitch*.25;c.fillStyle=scene.accent;for(let j=0;j<8;j++)c.fillRect((j*271)%W,(j*123)%H,W*.6,7+j*2)}
    c.restore();
  }
  return {validate,initial,action,render,keys};
})();
if(typeof module !== 'undefined')module.exports=StagePlugins;
