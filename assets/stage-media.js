'use strict';
const StageMedia=(function mediaModule(){
 const MAX_FILE=8*1024*1024,MAX_ASSETS=12,MAX_ENCODED=6*1024*1024,MAX_PIXELS=32000000;
 const isId=x=>typeof x==="string"&&/^[a-z][a-z0-9-]{0,63}$/.test(x);
 const bounds=(v,lo,hi,def)=>{v=v??def;if(typeof v!=="number"||!Number.isFinite(v)||v<lo||v>hi)throw Error("Invalid media geometry");return v};
 function validateAssets(raw){
   if(!Array.isArray(raw)||raw.length>MAX_ASSETS)throw Error("Expected up to 12 raster assets");
   const ids=new Set();let size=0;
   return raw.map(a=>{
     if(!a||!isId(a.id)||ids.has(a.id))throw Error("Invalid or duplicate asset ID");ids.add(a.id);
     if(typeof a.src!=="string")throw Error("Missing embedded raster");
     const m=/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(a.src);
     if(!m||m[2].length%4!==0||m[2].length>MAX_ENCODED)throw Error("Only embedded PNG, JPEG or WebP is allowed");
     const prefix=m[2];if(m[1]==="png"&&!prefix.startsWith("iVBORw0KGgo")||m[1]==="jpeg"&&!prefix.startsWith("/9j/")||m[1]==="webp"&&!prefix.startsWith("UklGR"))throw Error("Raster header does not match MIME");
     size+=a.src.length;if(size>MAX_ENCODED)throw Error("Pack raster budget exceeds 6 MiB encoded");
     return {id:a.id,name:typeof a.name==="string"?a.name.slice(0,100):a.id,src:a.src};
   });
 }
 function layer(l,assets){
   const o={x:bounds(l.x,-1,2,.5),y:bounds(l.y,-1,2,.5),width:bounds(l.width,.01,3,.8),height:bounds(l.height,.01,3,.8),rotation:bounds(l.rotation,-360,360,0),motion:l.motion??"none",blend:l.blend??"source-over"};
   if(!["none","drift","pulse","spin"].includes(o.motion)||!["source-over","screen","multiply","lighter"].includes(o.blend))throw Error("Invalid motion or blend");
   if(l.type==="kinetic"){o.fontSize=bounds(l.fontSize,12,300,100);return o}
   if(!assets.some(a=>a.id===l.asset))throw Error("Media layer references a missing asset");
   o.asset=l.asset;o.fit=l.fit??"contain";if(!["contain","cover","stretch"].includes(o.fit))throw Error("Invalid media fit");
   if(l.type==="sprite"){
     for(const [k,min,max,def] of [["columns",1,32,8],["rows",1,16,1],["frames",1,256,8],["fps",1,60,12]]){o[k]=bounds(l[k],min,max,def);if(k!=="fps"&&!Number.isInteger(o[k]))throw Error("Invalid sprite grid")}
     if(o.frames>o.columns*o.rows)throw Error("Sprite frames exceed grid");o.playback=l.playback??"loop";if(!["loop","pingpong","once"].includes(o.playback))throw Error("Invalid sprite playback");
   }
   return o;
 }
 function frameIndex(t,fps,n,mode){const i=Math.max(0,Math.floor(t*fps+1e-9));if(n===1)return 0;if(mode==="once")return Math.min(n-1,i);if(mode==="pingpong"){const p=2*n-2,k=i%p;return k<n?k:p-k}return i%n}
 function crop(img,l,t){let sw=img.naturalWidth||img.width,sh=img.naturalHeight||img.height,sx=0,sy=0;if(l.type==="sprite"){if(sw%l.columns||sh%l.rows)return null;sw/=l.columns;sh/=l.rows;const i=frameIndex(t,l.fps,l.frames,l.playback);sx=(i%l.columns)*sw;sy=Math.floor(i/l.columns)*sh}return {sx,sy,sw,sh}}
 function render(c,l,img,t,W,H,bass){
   const time=t*l.speed;let x=l.x*W,y=l.y*H,w=l.width*W,h=l.height*H,angle=l.rotation*Math.PI/180;
   if(l.motion==="drift"){x+=Math.sin(time*.6)*W*.035;y+=Math.cos(time*.45)*H*.025}
   if(l.motion==="pulse"){const z=1+.045*Math.sin(time*3)+.12*bass;w*=z;h*=z}
   if(l.motion==="spin")angle+=time*.35;
   c.save();c.translate(x,y);c.rotate(angle);c.globalCompositeOperation=l.blend;
   if(l.type==="kinetic"){c.font="900 "+l.fontSize+"px system-ui";c.textAlign="center";c.textBaseline="middle";c.fillText(l.text,0,0,w)}
   else if(img){const r=crop(img,l,time);if(r){const {sx,sy,sw,sh}=r;let dw=w,dh=h;if(l.fit!=="stretch"){const f=l.fit==="cover"?Math.max(w/sw,h/sh):Math.min(w/sw,h/sh);dw=sw*f;dh=sh*f}c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip();c.drawImage(img,sx,sy,sw,sh,-dw/2,-dh/2,dw,dh)}}
   c.restore();
 }
 async function decode(assets,old=new Map(),factory=()=>new Image()){
   const images=new Map();let pixels=0;for(const a of assets||[]){
     let entry=old.get(a.id);
     if(!entry||entry.src!==a.src){const img=factory();await new Promise((ok,fail)=>{img.onload=ok;img.onerror=()=>fail(Error("Cannot decode "+a.name));img.src=a.src});entry={src:a.src,img}}
     const w=entry.img.naturalWidth,h=entry.img.naturalHeight;if(!w||!h||w>8192||h>8192)throw Error("Unsupported raster dimensions: "+a.name);
     pixels+=w*h;if(pixels>MAX_PIXELS)throw Error("Decoded raster pixel budget exceeded");images.set(a.id,entry);
   }return images;
 }
 function checkGrid(pack,images){for(const l of pack.layers){if(l.type!=="sprite")continue;const img=images.get(l.asset)?.img;if(!img||img.naturalWidth%l.columns||img.naturalHeight%l.rows)throw Error("Sprite sheet dimensions must divide evenly by its grid")}}
 return {MAX_FILE,MAX_ENCODED,validateAssets,layer,frameIndex,crop,render,decode,checkGrid};
})();
if(typeof module!=='undefined')module.exports=StageMedia;
