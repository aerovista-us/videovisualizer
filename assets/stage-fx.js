'use strict';
const StageFX=(function fxEngine(){
 const catalog=[["lightning","Lightning"],["shake","Camera shake"],["smoke","Smoke bloom"],["glitch","Digital glitch"],["distortion","Bass distortion"],["vignette","Vignette"],["sparks","Sparks"],["title","Kinetic title"],["wipe","Color wipe"],["letterbox","Letterbox"],["shockwave","Shockwave rings"],["flare","Lens flare"],["confetti","Celebration confetti"],["scan","Signal scan"],["impact","Impact burst"],["focus","Focus frame"]];
 const ids=catalog.map(x=>x[0]),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
 function num(x,min,max,d){x=x??d;if(typeof x!=="number"||!Number.isFinite(x)||x<min||x>max)throw Error("Invalid effect value");return x}
 function validate(o){if(!o||!ids.includes(o.type))throw Error("Unknown effect type");const color=o.color??"#69e9ef",label=o.label??catalog.find(x=>x[0]===o.type)[1];if(typeof color!=="string"||!/^#[0-9a-f]{6}$/i.test(color)||typeof label!=="string"||!label.trim()||label.length>32)throw Error("Invalid effect label or color");const text=o.text??"ECHOVERSE";if(typeof text!=="string"||text.length>100)throw Error("Invalid title");return{type:o.type,label,color,duration:num(o.duration,.1,10,1.2),intensity:num(o.intensity,0,1,.65),text}}
 function defaults(){return ["lightning","shake","smoke","glitch","distortion","sparks","title","wipe"].map(type=>validate({type,duration:type==="smoke"?3:type==="title"?2:1.2,text:"WHERE VISION TAKES FLIGHT"}))}
 function validateBank(x){if(!Array.isArray(x)||x.length!==8)throw Error("Expected eight FX slots");return x.map(validate)}
 function key(k){return typeof k==="string"&&/^fx[1-8]$/.test(k)}
 function state(){return []}
 function add(list,definition,time,seed=0){if(!Number.isFinite(time)||time<0)throw Error("Invalid effect time");list.push({fx:validate(definition),time,seed:Number.isFinite(seed)?seed:0});if(list.length>64)list.splice(0,list.length-64)}
 function active(list,t){return list.filter(e=>t>=e.time&&t-e.time<e.fx.duration)}
 function reconstruct(cues,t){const list=[];for(const c of cues){if(c.time>t)break;if(key(c.key)&&c.fx&&t-c.time<c.fx.duration)add(list,c.fx,c.time,c.seed??0)}return list}
 function noise(n){const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
 function render(c,canvas,scratch,sc,events,t,{gentle=true,motion=true,bass=0}={}){
  const w=canvas.width,h=canvas.height,list=active(events,t);if(!list.length)return;
  let lightning=0,shake=0,distort=0,glitch=0,lightColor="#ffffff",wipe=null;
  const rows=list.map(e=>{const p=clamp((t-e.time)/e.fx.duration),strength=e.fx.intensity*(1-p);return {...e,p,strength}});
  // Only one composite displacement pass, bounded by safety preferences.
  for(const e of rows){const v=e.strength;if(e.fx.type==="shake")shake=Math.max(shake,v);if(e.fx.type==="distortion")distort=Math.max(distort,v);if(e.fx.type==="glitch")glitch=Math.max(glitch,v);if(e.fx.type==="lightning"&&v>lightning){lightning=v;lightColor=e.fx.color}if(e.fx.type==='wipe'&&(!wipe||v>wipe.strength))wipe=e;}
  if(shake||distort||glitch){
    sc.clearRect(0,0,w,h);sc.drawImage(canvas,0,0);c.save();const factor=motion?.15:1;
    const strength=Math.max(distort,glitch)*factor,z=1+.045*shake*factor,dx=Math.sin(t*53)*w*.014*shake*factor,dy=Math.cos(t*41)*h*.014*shake*factor;const ox=(w-w*z)/2+dx,oy=(h-h*z)/2+dy;if(strength){const count=motion?6:14;for(let i=0;i<count;i++){const y=Math.floor(i*h/count),end=Math.floor((i+1)*h/count),height=end-y;const shift=Math.sin(i*3+t*18)*w*.025*strength;c.drawImage(scratch,0,y,w,height,ox+shift,oy+y*z,w*z,height*z)}}else c.drawImage(scratch,ox,oy,w*z,h*z);
    c.restore();
  }
  for(const e of rows){const {fx,p,strength,seed}=e;if(["shake","distortion","glitch","lightning","wipe"].includes(fx.type))continue;const v=fx.intensity;c.save();c.fillStyle=c.strokeStyle=fx.color;
   if(fx.type==="smoke"){for(let i=0;i<12;i++){const x=(noise(seed+i)*.9+.05)*w+Math.sin(p*3+i)*w*.045,y=h*(.92-p*.38+noise(seed+i+90)*.12),r=w*(.07+noise(i+seed+33)*.11+p*.025);const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,fx.color);g.addColorStop(1,fx.color+"00");c.globalAlpha=strength*.13;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}}
   if(fx.type==="sparks"){c.globalAlpha=strength*.8;for(let i=0;i<42;i++){const a=noise(seed+i)*Math.PI*2,r=(.035+noise(seed+i+91)*.32)*w*p*(motion?.35:1),x=w*.5+Math.cos(a)*r,y=h*.5+Math.sin(a)*r+h*.16*p*p;c.fillRect(x,y,2+noise(i+7)*5,3+noise(i+8)*7)}}
   if(fx.type==="vignette"){const g=c.createRadialGradient(w/2,h/2,h*.2,w/2,h/2,w*.6);g.addColorStop(0,fx.color+"00");g.addColorStop(1,fx.color);c.globalAlpha=strength*.65;c.fillStyle=g;c.fillRect(0,0,w,h)}
   if(fx.type==="title"){c.globalAlpha=Math.min(1,p*12,(1-p)*8)*v;c.textAlign="center";c.textBaseline="middle";c.font="900 "+Math.round(h*.105*(1+(motion?0:.12)*Math.sin(p*Math.PI)))+"px system-ui";c.strokeStyle="#080a12";c.lineWidth=8;c.strokeText(fx.text,w/2,h*.48,w*.9);c.fillText(fx.text,w/2,h*.48,w*.9)}
   
   if(fx.type==="shockwave"){c.globalAlpha=strength*(gentle?.35:.7);c.lineWidth=3+v*8;for(let j=0;j<3;j++){c.beginPath();c.arc(w/2,h/2,Math.max(1,h*(.06+p*(motion?.25:.68)+j*.055)),0,Math.PI*2);c.stroke()}}
   if(fx.type==="flare"){const x=w*(.18+p*(motion?.12:.64)),y=h*.36,g=c.createRadialGradient(x,y,0,x,y,w*.25);g.addColorStop(0,fx.color);g.addColorStop(1,fx.color+"00");c.fillStyle=g;c.globalAlpha=strength*(gentle?.16:.38);c.fillRect(0,0,w,h);c.globalAlpha=strength*.35;c.fillRect(x-w*.16,y-2,w*.32,4)}
   if(fx.type==="confetti"){for(let j=0;j<48;j++){const x=noise(seed+j)*w,y=(noise(seed+j+80)*.5+p*(motion?.2:.75))*h;c.globalAlpha=strength*.75;c.fillStyle=j%3===0?"#ffffff":fx.color;c.save();c.translate(x,y);c.rotate(noise(j)*6+p*3);c.fillRect(-3,-7,6,14);c.restore()}}
   if(fx.type==="scan"){c.globalAlpha=strength*.4;const y=h*p;c.fillRect(0,y,w,3+v*9);c.globalAlpha=strength*.12;for(let j=0;j<12;j++)c.fillRect(0,(y+j*23)%h,w,2)}
   if(fx.type==="impact"){c.globalAlpha=strength*(gentle?.35:.7);c.lineWidth=3+v*4;for(let j=0;j<24;j++){const a=noise(seed+j)*Math.PI*2,r=h*(.07+p*(motion?.2:.55));c.beginPath();c.moveTo(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r);c.lineTo(w/2+Math.cos(a)*(r+70*v),h/2+Math.sin(a)*(r+70*v));c.stroke()}}
   if(fx.type==="focus"){c.globalAlpha=Math.min(1,p*8,(1-p)*8)*v;c.lineWidth=4;for(const sx of [-1,1])for(const sy of [-1,1]){const x=w/2+sx*w*.39,y=h/2+sy*h*.36;c.beginPath();c.moveTo(x-sx*80,y);c.lineTo(x,y);c.lineTo(x,y-sy*60);c.stroke()}}
   if(fx.type==="letterbox"){c.globalAlpha=Math.min(1,p*10,(1-p)*8)*v;c.fillRect(0,0,w,h*.12);c.fillRect(0,h*.88,w,h*.12)}
   c.restore()
  }
  if(wipe){c.save();c.fillStyle=wipe.fx.color;c.globalAlpha=Math.sin(Math.PI*wipe.p)*wipe.fx.intensity*(gentle?.08:.45);const x=(wipe.p*2-1)*w;c.fillRect(x-w*.3,0,w*.6,h);c.restore()}if(lightning){c.save();c.globalAlpha=lightning*(gentle?.06:.19);c.fillStyle=lightColor;c.fillRect(0,0,w,h);c.globalAlpha=lightning*(gentle?.2:.7);c.strokeStyle=lightColor;c.lineWidth=gentle?3:7;c.beginPath();c.moveTo(w*.72,0);for(let i=1;i<=8;i++)c.lineTo(w*(.72+Math.sin(i*8)*.06-i*.017),h*i*.11);c.stroke();c.restore()}
 }
 return {catalog,validate,defaults,validateBank,key,state,add,active,reconstruct,render};
})();
if(typeof module!=='undefined')module.exports=StageFX;
