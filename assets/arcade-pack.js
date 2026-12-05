'use strict';
const StageArcade = (function makePack(){
  const fighters=[
    {id:"nexus",name:"NeXuS // Sentinel",primary:"#63e9ff",secondary:"#214a66",kind:0,mark:"NX"},
    {id:"timbr",name:"TIMBR // Founder",primary:"#ffc775",secondary:"#67472c",kind:1,mark:"AV"},
    {id:"byte",name:"BYTE // Glitch Witch",primary:"#ed75ff",secondary:"#61368a",kind:2,mark:"BY"},
    {id:"echo",name:"ECHO // Bass Wraith",primary:"#acff76",secondary:"#31533b",kind:3,mark:"EV"},
    {id:"rogue",name:"ROGUE // Challenger",primary:"#ff596e",secondary:"#612636",kind:4,mark:"R"}
  ];
  const arenas=[
    {id:"rooftop",name:"SkyForge Rooftop",sky:"#25182e",accent:"#ff935f",floor:"#111522"},
    {id:"vault",name:"NeXuS Core Vault",sky:"#061c2a",accent:"#55dfff",floor:"#091c28"},
    {id:"underground",name:"EchoVerse Underground",sky:"#29152c",accent:"#fb52af",floor:"#1d111f"},
    {id:"throne",name:"AeroVista Obsidian Throne",sky:"#211d20",accent:"#ffc66c",floor:"#171315"}
  ];
  const moves=["jab","kick","projectile","guard","dash","finisher","super"];
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
  const get=(arr,id)=>arr.find(x=>x.id===id)||arr[0];
  const cycle=(arr,id)=>arr[(Math.max(0,arr.findIndex(x=>x.id===id))+1)%arr.length].id;
  function poly(c,pts,fill,stroke,w=2){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
  function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
  function line(c,x,y,X,Y,f,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
  function ellipse(c,x,y,rx,ry,f,stroke,w=2){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,Math.PI*2);if(f){c.fillStyle=f;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
  function label(c,s,x,y,size,color,align="center"){c.save();c.font="900 "+size+"px system-ui, sans-serif";c.textAlign=align;c.textBaseline="middle";c.fillStyle=color;c.fillText(s,x,y);c.restore()}
  function gradient(c,x,y,X,Y,a,b){const g=c.createLinearGradient(x,y,X,Y);g.addColorStop(0,a);g.addColorStop(1,b);return g}
  function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+"45");g.addColorStop(1,color+"00");rect(c,x-r,y-r,r*2,r*2,g)}
  function av(c,x,y,size,col){c.save();c.translate(x,y);c.scale(size/100,size/100);poly(c,[[-50,29],[0,-38],[50,29],[20,29],[0,0],[-20,29]],col);poly(c,[[-14,32],[0,10],[14,32]],"#f5fbff");c.restore()}
  function drawArena(c,id,t,energy,{rain=false,frequency=null}={}){
    const a=get(arenas,id),col=a.accent;c.save();
    rect(c,0,0,1920,1080,gradient(c,0,0,0,1080,"#070912",a.sky));glow(c,960,430,680,col);
    // Layered sky, architecture, foreground and floor. Fixed geometry; only lighting moves.
    if(a.id==="rooftop"){
      ellipse(c,960,360,190,190,gradient(c,960,150,960,570,"#ffc395","#94234f"));
      for(let i=0;i<20;i++)rect(c,770,180+i*20,380,5,"#170e2160");
      for(let layer=0;layer<2;layer++)for(let i=0;i<27;i++){
        const x=i*76-40+layer*23,h=115+((i*173+layer*91)%390),y=720-h,w=54+(i*23)%54;
        rect(c,x,y,w,h,layer?"#101321":"#181629");rect(c,x,y,w,3,col+"60");
        for(let j=0;j<8;j++)for(let k=0;k<3;k++)if((i+j*3+k*7)%5<2&&y+19+j*24<710)rect(c,x+9+k*14,y+19+j*24,5,11,col+"50");
      }
      rect(c,0,680,1920,38,"#0e1221");for(let i=0;i<20;i++)line(c,i*105,623,i*105,680,"#5c5870",5);
      line(c,0,623,1920,623,col+"70",5);label(c,"S K Y F O R G E   /   R O O F T O P",960,585,24,"#f2d9c2");
    }else if(a.id==="vault"){
      for(let i=0;i<9;i++){
        const x=40+i*208;rect(c,x,180,170,540,"#080f1b");rect(c,x+5,185,160,530,"#152e40");
        for(let j=0;j<12;j++){let y=210+j*40;rect(c,x+18,y,132,30,"#070f1a");rect(c,x+25,y+8,65,4,col+"50");ellipse(c,x+136,y+15,4,4,(j+i+Math.floor(t*2))%6===0?"#fff":col)}
        line(c,x+6,185,x+6,715,col+"90",3);
      }
      rect(c,710,205,500,415,"#07111ee8");c.strokeStyle=col+"70";c.lineWidth=4;c.strokeRect(710,205,500,415);av(c,960,392,210,col);label(c,"N E X U S   /   C O R E",960,550,30,col);
      for(let i=0;i<8;i++)line(c,960,170,80+i*250,0,col+"30",3);
    }else if(a.id==="underground"){
      for(let i=0;i<8;i++){
        const x=80+i*250;poly(c,[[x,140],[x+70,140],[x+235,735],[x-140,735]],col+"0c");
        ellipse(c,x+35,140,48,18,"#100a1c",col+"90",4);
      }
      for(const x of [110,350,1570,1810]){rect(c,x-95,270,190,445,"#0a0912");c.strokeStyle="#51394c";c.lineWidth=5;c.strokeRect(x-95,270,190,445);for(let j=0;j<3;j++){ellipse(c,x,350+j*135,69,61,"#16101c",col+"60",4);ellipse(c,x,350+j*135,25+energy*9,25+energy*9,"#08070f",col+"70",3)}}
      glow(c,960,350,300,col);label(c,"E C H O V E R S E",960,330,72,"#ffe0f2");label(c,"U N D E R G R O U N D",960,395,30,col);
      for(let i=0;i<34;i++){let h=20+(frequency?frequency[i*3]/255:Math.abs(Math.sin(t*4+i)))*100;rect(c,600+i*21,645-h,12,h,col+"90")}
    }else{
      for(let i=0;i<7;i++){let x=100+i*286;poly(c,[[x-55,0],[x+55,0],[x+105,720],[x-105,720]],"#151319","#584a37",3);line(c,x-45,0,x-70,720,col+"70",4)}
      for(let i=0;i<5;i++)poly(c,[[960-380-i*60,715],[960-300-i*60,665],[960+300+i*60,665],[960+380+i*60,715]],i%2?"#252019":"#161317",col+"30");
      poly(c,[[780,630],[780,340],[870,210],[1050,210],[1140,340],[1140,630]],"#17131a",col,5);av(c,960,395,240,col);label(c,"A E R O V I S T A",960,545,38,col);
    }
    rect(c,0,720,1920,360,gradient(c,0,720,0,1080,a.floor,"#080a10"));
    for(let i=-12;i<=12;i++)line(c,960+i*90,720,960+i*310,1080,col+"25",2);
    for(let i=1;i<11;i++){const y=720+360*(i/10)**2;line(c,0,y,1920,y,col+"30",2)}
    line(c,0,720,1920,720,col+"80",4);
    for(let i=0;i<16;i++){const x=(i*137+t*45)%1920,y=755+(i*83)%300;ellipse(c,x,y,12+energy*5,2,col+"55")}
    for(let i=0;i<48;i++){const v=frequency?frequency[i*3]/255:.12+.08*Math.sin(t*3+i);const h=8+v*110*energy;rect(c,25+i*17,1045-h,10,h,col+"75");rect(c,1885-i*17,1045-h,10,h,col+"75")}
    if(rain)for(let i=0;i<125;i++){const x=(i*157-t*250+192000)%1920,y=(i*91+t*(550+i%5*75))%1080;line(c,x,y,x-20,y+45,"#c0eaff45",2)}
    c.restore();
  }
  // Articulated rig: each limb has an independent joint, armor and highlight.
  function limb(c,x,y,X,Y,thick,f,col){c.save();c.lineCap="round";line(c,x,y,X,Y,"#070913",thick+9);line(c,x,y,X,Y,f,thick);line(c,x-3,y-3,X-3,Y-3,col+"aa",Math.max(3,thick*.12));ellipse(c,X,Y,thick*.45,thick*.45,"#141923",col+"99",3);c.restore()}
  function drawFighter(c,id,x,y,side,t,energy,pose={}){
    const f=get(fighters,id),col=f.primary,mid=f.secondary,dir=side===1?1:-1;
    const age=pose.age??99,dur=pose.move==="finisher"?1.35:pose.move==="projectile"?.85:.62;
    const hit=pose.active&&age>=0&&age<dur?Math.sin(Math.PI*clamp(age/dur)):0;
    const hurt=pose.hurt?Math.sin(Math.PI*clamp(age/.45)):0,bob=Math.sin(t*4+side)*5;
    const kick=pose.move==="kick"?hit:0,jab=["jab","dash","finisher","super"].includes(pose.move)?hit:0,guard=pose.move==="guard"?hit:0,cast=pose.move==="projectile"?hit:0;
    c.save();c.translate(x+dir*(jab*115+kick*72-hurt*50),y+bob);c.scale(dir*(pose.scale||1),pose.scale||1);
    ellipse(c,0,8,168,24,"#0009");if(pose.ko){c.translate(-60,0);c.rotate(-1.15);c.translate(-120,-120)}
    if(f.kind===1||f.kind===2||f.kind===3){poly(c,[[-90,-395],[-145,-370],[-182-Math.sin(t*3)*18,-102],[-60,-145],[100,-125],[112,-370]],"#151323",col+"65",3)}
    // rear leg, front leg with independently animated knee/ankle
    limb(c,-45,-235,-99,-125,62,mid,col);limb(c,-99,-125,-139,-15,51,"#202638",col);
    limb(c,45,-235,82+kick*87,-120-kick*100,66,mid,col);limb(c,82+kick*87,-120-kick*100,130+kick*140,-15-kick*195,49,"#242a3a",col);
    poly(c,[[-161,-30],[-104,-30],[-73,0],[-178,0]],"#0b101a",col,3);
    poly(c,[[103+kick*140,-32-kick*195],[153+kick*140,-32-kick*195],[190+kick*140,-3-kick*195],[96+kick*140,-3-kick*195]],"#0b101a",col,3);
    // segmented abdominal and chest plate
    poly(c,[[-88,-380],[-53,-409],[53,-409],[96,-365],[76,-253],[40,-223],[-45,-223],[-80,-255]],gradient(c,-100,-420,100,-210,mid,"#101622"),col,4);
    poly(c,[[-72,-375],[-39,-397],[42,-397],[75,-369],[46,-318],[-48,-318]],"#0b1422",col+"99",3);
    for(let j=0;j<3;j++)poly(c,[[-44,-307+j*18],[44,-307+j*18],[32,-294+j*18],[-32,-294+j*18]],mid,col+"55",2);
    rect(c,-63,-249,126,22,"#080d17");rect(c,-13,-249,26,22,col);av(c,0,-356,64,col);
    // back arm, active forward arm
    limb(c,-84,-367,-132+guard*60,-298-guard*44,51,mid,col);limb(c,-132+guard*60,-298-guard*44,-53+guard*83,-292-guard*84,42,"#24283a",col);
    const ex=132+jab*60+cast*40-guard*60,ey=-309-jab*47-cast*42-guard*75,fx=181+jab*145+cast*90-guard*90,fy=-327-jab*35-cast*40-guard*75;
    limb(c,83,-368,ex,ey,57,mid,col);limb(c,ex,ey,fx,fy,45,"#222a3b",col);poly(c,[[fx-22,fy-26],[fx+22,fy-26],[fx+35,fy-6],[fx+21,fy+25],[fx-23,fy+20]],"#101724",col,4);
    // character-specific helmet, crown, hood or visor
    ellipse(c,0,-468,52,61,"#0b111e",col,4);
    if(f.kind===1){poly(c,[[-61,-493],[-39,-542],[-22,-517],[0,-549],[22,-517],[44,-542],[64,-492]],mid,col,4)}
    else if(f.kind===2){poly(c,[[-79,-436],[-62,-512],[0,-554],[61,-513],[78,-436],[43,-454],[0,-524],[-43,-454]],"#29203c",col,4)}
    else if(f.kind===3){poly(c,[[-69,-499],[-91,-530],[-44,-514],[0,-539],[44,-514],[91,-530],[69,-499]],mid,col,4)}
    else{poly(c,[[-63,-487],[-52,-526],[-17,-545],[35,-535],[66,-501],[50,-482],[-48,-482]],mid,col,4)}
    poly(c,[[-43,-483],[47,-483],[40,-459],[-37,-459]],col);line(c,-28,-478,31,-478,"#fff",4);
    poly(c,[[-33,-448],[37,-448],[23,-425],[-22,-425]],"#253243",col+"80",2);
    c.save();c.scale(dir,1);label(c,f.mark,0,-278,18,"#fff");c.restore();
    if(guard>0){ellipse(c,140,-290,100+guard*30,180,"#55dfff13",col+"bb",6)}
    if(cast>0)glow(c,fx,fy,85+cast*55,col);
    if(jab>.3||kick>.3){line(c,-185,-340,100,-340,col+"55",7);line(c,-155,-310,100,-310,col+"40",3)}
    c.restore();
  }
  function drawMove(c,move,side,age,col,energy){
    const dir=side===1?1:-1,origin=side===1?720:1200;
    if(age<0||age>1.5)return;c.save();
    if(move==="projectile"&&age<.9){const x=origin+dir*age*720,y=565;glow(c,x,y,140,col);for(let i=0;i<8;i++)ellipse(c,x-dir*i*22,y,38-i*3,22-i*1.5,col+["df","aa","88","66","55","44","33","22"][i]);ellipse(c,x,y,22,15,"#fff")}
    if(move==="finisher"||move==="super"){const p=clamp(age/1.2),r=80+p*730;c.globalAlpha=1-p;ellipse(c,960,610,r,r*.37,null,col,10);ellipse(c,960,610,r*.72,r*.26,null,"#fff",4);for(let i=0;i<24;i++){let a=i*Math.PI/12;line(c,960+Math.cos(a)*r*.65,610+Math.sin(a)*r*.35,960+Math.cos(a)*r,610+Math.sin(a)*r*.55,col,4)}}
    if(move==="dash"&&age<.55){c.globalAlpha=1-age/.55;for(let i=0;i<9;i++)line(c,origin-dir*i*45,420+i*35,origin-dir*i*45-dir*220,420+i*35,col+"70",4)}
    if(move==="kick"&&age<.62){c.globalAlpha=1-age/.62;c.strokeStyle=col;c.lineWidth=14;c.beginPath();c.ellipse(origin,640,235,160,0,-1.3,1.1);c.stroke()}
    c.restore();
  }
  function bossOverlay(c,id,age){
    const f=get(fighters,id),p=clamp(age/2.4);c.save();
    if(p<1){const bar=95*(1-Math.max(0,(p-.7)/.3));rect(c,0,0,1920,bar,"#05070b");rect(c,0,1080-bar,1920,bar,"#05070b");c.globalAlpha=clamp(Math.sin(p*Math.PI)*2);glow(c,1320,490,430,f.primary);rect(c,0,784,1920,126,"#060810b9");label(c,f.name.toUpperCase(),960,830,55,f.primary);label(c,"F I N A L   B O S S   /   A E R O V I S T A",960,884,22,"#f1f4fa")}
    c.restore();
  }
  return {version:2,fighters,arenas,moves,get,cycle,drawArena,drawFighter,drawMove,bossOverlay};
})();
if(typeof module !== 'undefined') module.exports = StageArcade;
