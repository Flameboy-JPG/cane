// Hey Cane custom 3D viewer. Written from scratch with raw WebGL.
// No Three.js, no model-viewer, no external source.
(function(){
const PIECES=[
 {id:'handle',name:'Handle',z:[1020,1200],label:[70,0,1145],title:'Handle — fingerprint, buttons, voice',
  text:'The hand piece pulls away. Inside are the fingerprint sensor, Talk/SOS/Music buttons, microphone, speaker and vibration motor.',
  list:['Fingerprint recess + red bezel','3 button caps','Mic + speaker grille','USB-C charging slot + cover','Vibration motor in grip']},
 {id:'battery',name:'Battery',z:[820,1020],label:[55,0,925],title:'Battery section — power',
  text:'Battery tray slides on rails and snap-clips in. Charging board sits below it, wires run through the rear channel.',
  list:['Protected battery pack','USB-C charging/boost board','Battery tray + snap clips','Rear wire channel','Front access window']},
 {id:'pisim',name:'Pi + SIM',z:[700,820],label:[55,0,760],title:'Pi + SIM section — brain + cellular radio',
  text:'Raspberry Pi Zero 2 W runs safety, voice and chatbot. SIM7670G board adds LTE data, calls, texts and GPS. microSD is the offline data chip.',
  list:['Raspberry Pi Zero 2 W','microSD data chip','SIM7670G LTE + GPS board','LTE + GPS antennas','Wi-Fi / Bluetooth / hotspot']},
 {id:'camera',name:'Camera',z:[500,700],label:[55,0,600],title:'Camera section — exact middle',
  text:'Mini camera sits at 600 mm, exact middle of the 1200 mm adult cane, tilted slightly up behind a clear window.',
  list:['Mini camera module','Camera bracket','Lens window at 600 mm','Ribbon cable to Pi','Obstacle identification AI']},
 {id:'sensors',name:'Sensors',z:[300,500],label:[55,0,420],title:'Sensor section — instant warnings',
  text:'Ultrasonic sensors warn before camera AI finishes. Forward sensors catch obstacles, angled sensor catches drop-offs and low objects.',
  list:['2 forward obstacle sensors','1 angled downward sensor','Instant vibration warning','Motion sensor','Wire channel to Pi']},
 {id:'lower',name:'Lower shaft',z:[100,300],label:[48,0,200],title:'Lower shaft — strong + visible',
  text:'Hollow lower shaft keeps wires inside, red reflective ring makes the cane visible, coupler and locking collar keep it strong.',
  list:['Hollow wire channel','Red reflective strip ring','Bayonet coupler','Red hand-locking collar','Adult extension spacer option']},
 {id:'tip',name:'Tip',z:[0,100],label:[48,0,45],title:'Tip — replaceable',
  text:'Tip socket pushes and twists on by hand, so a worn tip can be replaced without rebuilding the cane.',
  list:['Replaceable tip socket','Rubber grip end','Twist-lock joint','Tap strength test']}
];
window.HEY_CANE_PIECES=PIECES;
const SUBPIECES=[
 {id:'fingerprint',piece:'handle',name:'Fingerprint sensor',center:[0,20,1148],text:'Unlocks private places, contacts and account data. Safety warnings and SOS still work while locked. Fingerprint data never leaves the cane.',list:['Top handle recess','Red bezel ring','Local-only matching','Locks private data']},
 {id:'buttons',piece:'handle',name:'Talk / SOS / Music buttons',center:[0,20,1108],text:'Three real buttons you can feel. Talk starts Hey Cane, SOS calls for help, Music controls songs. No screen needed.',list:['Talk button','SOS button','Music button','Snap-in button caps']},
 {id:'speaker',piece:'handle',name:'Speaker + microphone',center:[0,16,1068],text:'Small speaker says warnings and chatbot answers. Microphone listens for Hey Cane, commands and calls.',list:['Speaker grille','Microphone hole','Voice warnings','Bluetooth headphones optional']},
 {id:'vibration',piece:'handle',name:'Vibration motor',center:[72,-4,1162],text:'Instant warning motor inside the grip. It buzzes before camera AI finishes, and stronger buzz means closer danger.',list:['Inside grip','Instant danger buzz','Stronger = closer','Works while locked']},
 {id:'battery-pack',piece:'battery',name:'Battery pack',center:[0,0,925],text:'Protected rechargeable battery inside the cane. It powers Pi, camera, sensors, SIM, speaker and vibration. Real battery life gets tested.',list:['Protected pack','Tray + snap clips','USB-C rechargeable','No outside box']},
 {id:'charging',piece:'battery',name:'USB-C charging board',center:[0,8,835],text:'Charging and boost board. Plug USB-C into the handle slot, red cover snaps shut after.',list:['USB-C slot','Charge protection','Boost power for Pi','Snap cover']},
 {id:'pi',piece:'pisim',name:'Raspberry Pi Zero 2 W',center:[0,0,772],text:'The brain. Runs safety, camera AI, voice commands, tiny offline chatbot, alarms, reminders, music and saved places.',list:['One board only','Wi-Fi + Bluetooth','Camera connector','512 MB RAM plan']},
 {id:'microsd',piece:'pisim',name:'microSD data chip',center:[11,5,745],text:'Offline data chip inside the cane. Stores account, saved places, contacts, reminders, maps, music and sync queue.',list:['Works offline','Saved places','Offline maps','Wireless mirror sync']},
 {id:'sim',piece:'pisim',name:'SIM7670G LTE + GPS board',center:[0,-8,718],text:'Cellular radio board. The SIM card is the plan, this board is the radio. Adds LTE data, calls, texts and GPS.',list:['LTE data','Voice calls + texts','GPS built in','Carrier test needed']},
 {id:'antennas',piece:'pisim',name:'LTE + GPS antennas',center:[0,-13,760],text:'Antennas run inside the section so SIM and GPS signals can get out without anything hanging outside the cane.',list:['LTE antenna','GPS antenna','Inside shell','Outdoor GPS']},
 {id:'camera-module',piece:'camera',name:'Mini camera',center:[0,12,600],text:'Camera at 600 mm, exact middle of the cane. It identifies obstacles after sensors warn. Target at least 90/100 correct outdoors.',list:['Exact middle','Clear lens window','Object AI','No face recognition']},
 {id:'camera-board',piece:'camera',name:'Camera bracket + cable',center:[0,-10,600],text:'Bracket holds camera tilted slightly up. Ribbon cable runs inside to the Pi, no outside wires.',list:['Tilted bracket','Ribbon cable','Inside wire channel','Replaceable module']},
 {id:'obstacle-sensors',piece:'sensors',name:'Obstacle sensors',center:[0,14,418],text:'Ultrasonic sensors measure distance many times per second and trigger vibration instantly, before camera AI speaks.',list:['Forward sensors','Angled drop sensor','Instant vibration','Camera confirms']},
 {id:'motion',piece:'sensors',name:'Motion sensor',center:[0,-8,345],text:'Detects cane movement, taps, falls and direction changes. Helps safety warnings and activity tracking.',list:['Tap detection','Fall detection','Movement tracking','Low power']},
 {id:'wire-channel',piece:'lower',name:'Wire channel',center:[0,-10,200],text:'All wires run through the rear channel inside every section. Nothing hangs outside, nothing gets pinched at joints.',list:['Rear channel','Slack at joints','No outside wires','Hand assembly']},
 {id:'reflective',piece:'lower',name:'Reflective ring',center:[0,0,165],text:'Red reflective ring makes the cane easier to see at night. Prints red or uses reflective strip.',list:['Night visibility','Red accent','Replaceable strip','Lower shaft']},
 {id:'tip-socket',piece:'tip',name:'Replaceable tip',center:[0,0,45],text:'Tip pushes and twists on by hand. When it wears down, replace only the tip, not the whole cane.',list:['Twist-lock','Rubber grip','Replaceable','Tap test']}
];
window.HEY_CANE_SUBPIECES=SUBPIECES;


const canvas=document.getElementById('gl'), stage=document.getElementById('stage'), labelsEl=document.getElementById('labels');
const gl=canvas.getContext('webgl',{alpha:true,antialias:true});
if(!gl){stage.innerHTML='<p style="padding:30px">WebGL is not available in this browser.</p>';return;}

const vs=`attribute vec3 p;attribute vec3 n;attribute vec3 c;attribute float a;
uniform mat4 mvp;uniform mat4 mv;varying vec3 vc;varying vec3 vn;varying float va;
void main(){gl_Position=mvp*vec4(p,1.0);vn=mat3(mv)*n;vc=c;va=a;}`;
const fs=`precision mediump float;varying vec3 vc;varying vec3 vn;varying float va;
void main(){vec3 N=normalize(vn);vec3 L=normalize(vec3(.45,.65,.75));
float d=max(dot(N,L),0.0);float rim=pow(1.0-abs(N.z),2.0)*.18;
vec3 col=vc*(.34+.78*d)+rim;gl_FragColor=vec4(col,va);}`;
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}
const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);gl.useProgram(prog);
const loc={p:gl.getAttribLocation(prog,'p'),n:gl.getAttribLocation(prog,'n'),c:gl.getAttribLocation(prog,'c'),a:gl.getAttribLocation(prog,'a'),
mvp:gl.getUniformLocation(prog,'mvp'),mv:gl.getUniformLocation(prog,'mv')};

// geometry builder
let verts=[];let currentSub=null;
function tri(a,b,c,color,piece,internal){
 const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
 let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
 const l=Math.hypot(...n)||1;n=n.map(x=>x/l);
 for(const p of [a,b,c]) verts.push({p,n,c:color,piece,internal:!!internal,sub:currentSub||piece});
}
function quad(a,b,c,d,color,piece,internal){tri(a,b,c,color,piece,internal);tri(a,c,d,color,piece,internal);}
function box(cx,cy,cz,sx,sy,sz,color,piece,internal){
 const x1=cx-sx/2,x2=cx+sx/2,y1=cy-sy/2,y2=cy+sy/2,z1=cz-sz/2,z2=cz+sz/2;
 quad([x1,y2,z1],[x2,y2,z1],[x2,y2,z2],[x1,y2,z2],color,piece,internal);
 quad([x2,y1,z1],[x1,y1,z1],[x1,y1,z2],[x2,y1,z2],color,piece,internal);
 quad([x2,y2,z1],[x2,y1,z1],[x2,y1,z2],[x2,y2,z2],color,piece,internal);
 quad([x1,y1,z1],[x1,y2,z1],[x1,y2,z2],[x1,y1,z2],color,piece,internal);
 quad([x1,y1,z2],[x2,y1,z2],[x2,y2,z2],[x1,y2,z2],color,piece,internal);
 quad([x1,y2,z1],[x2,y2,z1],[x2,y1,z1],[x1,y1,z1],color,piece,internal);
}
function cyl(cx,cy,cz,r,h,color,piece,internal,axis='z',seg=36){
 for(let i=0;i<seg;i++){
  const a=i/seg*Math.PI*2,b=(i+1)/seg*Math.PI*2;
  let p1,p2,p3,p4,c1,c2;
  if(axis==='z'){p1=[cx+r*Math.cos(a),cy+r*Math.sin(a),cz-h/2];p2=[cx+r*Math.cos(b),cy+r*Math.sin(b),cz-h/2];p3=[cx+r*Math.cos(b),cy+r*Math.sin(b),cz+h/2];p4=[cx+r*Math.cos(a),cy+r*Math.sin(a),cz+h/2];c1=[cx,cy,cz-h/2];c2=[cx,cy,cz+h/2];}
  else if(axis==='y'){p1=[cx+r*Math.cos(a),cy-h/2,cz+r*Math.sin(a)];p2=[cx+r*Math.cos(b),cy-h/2,cz+r*Math.sin(b)];p3=[cx+r*Math.cos(b),cy+h/2,cz+r*Math.sin(b)];p4=[cx+r*Math.cos(a),cy+h/2,cz+r*Math.sin(a)];c1=[cx,cy-h/2,cz];c2=[cx,cy+h/2,cz];}
  else{p1=[cx-h/2,cy+r*Math.cos(a),cz+r*Math.sin(a)];p2=[cx-h/2,cy+r*Math.cos(b),cz+r*Math.sin(b)];p3=[cx+h/2,cy+r*Math.cos(b),cz+r*Math.sin(b)];p4=[cx+h/2,cy+r*Math.cos(a),cz+r*Math.sin(a)];c1=[cx-h/2,cy,cz];c2=[cx+h/2,cy,cz];}
  quad(p1,p2,p3,p4,color,piece,internal);tri(c1,p2,p1,color,piece,internal);tri(c2,p4,p3,color,piece,internal);
 }
}
function sphere(cx,cy,cz,r,color,piece,internal,sz=1){
 const lat=14,lon=24;
 for(let i=0;i<lat;i++){const t1=i/lat*Math.PI,t2=(i+1)/lat*Math.PI;
  for(let j=0;j<lon;j++){const a=j/lon*Math.PI*2,b=(j+1)/lon*Math.PI*2;
   const P=(t,ph)=>[cx+r*Math.sin(t)*Math.cos(ph),cy+r*Math.sin(t)*Math.sin(ph),cz+r*Math.cos(t)*sz];
   quad(P(t1,a),P(t1,b),P(t2,b),P(t2,a),color,piece,internal);}}
}
function ring(cz,r,h,color,piece){cyl(0,0,cz,r,h,color,piece,false,'z',40);}
const BLACK=[.055,.065,.085],BLACK2=[.10,.12,.16],RED=[.91,.10,.16],DARKRED=[.62,.05,.09];
const GREEN=[.08,.62,.28],BLUE=[.12,.38,.95],YELLOW=[1,.72,.12],CYAN=[.1,.75,.9],GRAY=[.55,.60,.68],WHITE=[.94,.96,1];

// shell pieces
cyl(0,0,1105,22,170,BLACK,'handle');sphere(0,0,1188,22,BLACK,'handle',false,.55);
cyl(38,-4,1162,15,128,BLACK,'handle',false,'x');sphere(102,-4,1162,15,BLACK,'handle');sphere(-26,-4,1162,15,BLACK,'handle');
ring(1032,22.4,10,RED,'handle');
cyl(0,21,1148,11,5,BLACK2,'handle',false,'y');cyl(0,23,1148,12,3,RED,'handle',false,'y');
[-14,0,14].forEach((x,i)=>cyl(x,22,1108,6,7,i===1?RED:BLACK2,'handle',false,'y',24));
for(let i=0;i<5;i++)for(let j=0;j<3;j++)cyl(-10+i*5,21,1061+j*7,1.7,4,GRAY,'handle',false,'y',10);
box(23,0,1052,5,13,6,RED,'handle');

const sections=[['battery',820,1020,21],['pisim',700,820,21],['camera',500,700,21],['sensors',300,500,20],['lower',100,300,16]];
for(const [id,z1,z2,r] of sections){
 cyl(0,0,(z1+z2)/2,r,z2-z1,BLACK,id);
 ring(z1+7,r+.7,9,RED,id);ring(z2-7,r+.7,9,RED,id);
 box(0,r-1,(z1+z2)/2,26,3,Math.min(120,(z2-z1)*.62),BLACK2,id); // access panel
}
cyl(0,20,600,10,8,BLACK2,'camera',false,'y',32);cyl(0,24,600,7,4,CYAN,'camera',false,'y',32);
cyl(0,19,445,8.5,7,GRAY,'sensors',false,'y',28);cyl(0,19,390,8.5,7,GRAY,'sensors',false,'y',28);
ring(165,17.2,18,RED,'lower');
cyl(0,0,62,15.5,76,BLACK,'tip');cyl(0,0,18,18,36,BLACK2,'tip');sphere(0,0,8,18,BLACK2,'tip',false,.45);ring(92,16.2,9,RED,'tip');
// couplers + collars at joints
for(const z of [1020,820,700,500,300,100]){
 const piece=z>=1020?'handle':z>=820?'battery':z>=700?'pisim':z>=500?'camera':z>=300?'sensors':'lower';
 cyl(0,0,z,17.2,64,GRAY,piece,true);
 cyl(0,0,z,z===100?18.5:23.8,28,RED,piece);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r=z===100?18.2:23.6;
  box(r*Math.cos(a),r*Math.sin(a),z,4,4,24,DARKRED,piece);}
}
// internal mechanisms
currentSub='battery-pack';box(0,0,925,30,15,145,YELLOW,'battery',true);currentSub='charging';box(0,8,835,28,4,36,GREEN,'battery',true);
currentSub='pi';box(0,0,772,30,5,65,GREEN,'pisim',true);currentSub='microsd';box(11,5,745,11,2,15,BLACK2,'pisim',true);
currentSub='sim';box(0,-8,718,32,6,40,BLUE,'pisim',true);currentSub='antennas';cyl(-13,-13,760,2,95,CYAN,'pisim',true,'z',10);cyl(13,-13,760,2,95,RED,'pisim',true,'z',10);
currentSub='camera-module';box(0,8,600,25,12,25,BLACK2,'camera',true);cyl(0,16,600,8,8,CYAN,'camera',true,'y',28);
currentSub='camera-board';box(0,-10,600,28,4,70,GREEN,'camera',true);
currentSub='obstacle-sensors';cyl(0,12,445,8,14,GRAY,'sensors',true,'y',24);cyl(0,12,390,8,14,GRAY,'sensors',true,'y',24);
currentSub='motion';box(0,-8,345,24,5,34,BLUE,'sensors',true);
currentSub='fingerprint';cyl(0,12,1148,9,7,GRAY,'handle',true,'y',24);currentSub='speaker';cyl(0,12,1068,13,8,GRAY,'handle',true,'y',28);currentSub='buttons';box(0,14,1108,34,5,18,RED,'handle',true);
currentSub='vibration';cyl(72,-4,1162,9,24,YELLOW,'handle',true,'x',20);currentSub='buttons';box(0,-8,1108,30,5,42,GREEN,'handle',true);
currentSub='wire-channel';box(0,-10,200,7,5,180,CYAN,'lower',true);currentSub='reflective';cyl(0,0,165,17.6,18,RED,'lower',true);currentSub='tip-socket';box(0,-8,55,18,6,55,GRAY,'tip',true);
// wire spine
currentSub='wire-channel';cyl(0,-13,600,2.2,1080,CYAN,'lower',true,'z',10);currentSub=null;

let mode='color',selected=new Set(),focused=null,labelsOn=true,spinning=false;
let pieceColors={handle:'#11141c',battery:'#11141c',pisim:'#11141c',camera:'#11141c',sensors:'#11141c',lower:'#11141c',tip:'#11141c',accent:'#e82632'};
function hexRgb(h){const n=parseInt(h.slice(1),16);return [((n>>16)&255)/255,((n>>8)&255)/255,(n&255)/255];}
window.setCaneColors=function(colors){pieceColors={...pieceColors,...colors};};
window.getCaneColors=function(){return {...pieceColors};};
let yaw=-.55,pitch=.18,zoom=1,panX=0,panY=0;
const explodeZ={handle:150,battery:90,pisim:45,camera:0,sensors:-45,lower:-95,tip:-150};

function buildBuffer(){
 const data=[];
 for(const v of verts){
  const isSel=selected.has(v.piece);
  if(focused && v.sub!==focused) continue;
  if(v.internal && mode==='color' && !isSel && !focused) continue;
  if(v.internal && mode==='mono' && !isSel && !focused) continue;
  let p=[...v.p];
  if(mode==='exploded' && !v.internal) p[2]+=explodeZ[v.piece]||0;
  if(isSel && !v.internal){p[0]+=190;p[1]+=35;}
  if(focused){const fc=SUBPIECES.find(x=>x.id===focused).center;p=[p[0]-fc[0],p[1]-fc[1],p[2]-fc[2]+600];}
  if(isSel && v.internal){p[0]-=25;}
  let c=v.c,a=1;
  if(!v.internal && mode!=='mono'){
    const isAccent=(v.c===RED||v.c===DARKRED);
    c=hexRgb(isAccent?pieceColors.accent:(pieceColors[v.piece]||'#11141c'));
    if(v.c===BLACK2)c=c.map(x=>Math.min(1,x*1.7+.04));
    if(v.c===CYAN||v.c===GRAY)c=v.c;
  }
  if(mode==='mono') c=[.72,.75,.80];
  if(mode==='xray' && !v.internal) a=.20;
  if(mode==='inside' && !v.internal) a=.07;
  if(mode==='exploded' && !v.internal) a=.92;
  if(isSel && !v.internal) a=.96;
  data.push(p[0],p[1],p[2],v.n[0],v.n[1],v.n[2],c[0],c[1],c[2],a);
 }
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);
 return {buf,count:data.length/10};
}
function matMul(a,b){const o=new Array(16).fill(0);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o;}
function perspective(fov,asp,n,f){const t=1/Math.tan(fov/2);return [t/asp,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0];}
function translate(x,y,z){return [1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1];}
function rotX(a){const c=Math.cos(a),s=Math.sin(a);return [1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1];}
function rotZ(a){const c=Math.cos(a),s=Math.sin(a);return [c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1];}
function scale(s){return [s,0,0,0,0,s,0,0,0,0,s,0,0,0,0,1];}
function matrices(){
 const asp=canvas.width/canvas.height;
 // model z-up -> view: center z600, rotate yaw around z, pitch around x, scale mm
 let mv=translate(panX,panY,-1750/zoom);
 mv=matMul(mv,rotX(pitch));mv=matMul(mv,rotZ(yaw));mv=matMul(mv,translate(0,0,-600));
 // swap y/z for screen up: rotate -90 x baked into pitch base
 mv=matMul(translate(panX,panY,-1750/zoom),matMul(rotX(pitch-Math.PI/2),matMul(rotZ(yaw),translate(0,0,-600))));
 const mvp=matMul(perspective(.72,asp,10,5000),mv);
 return {mv,mvp};
}
function project(p){
 const {mvp}=matrices();const v=[p[0],p[1],p[2],1],o=[0,0,0,0];
 for(let r=0;r<4;r++)o[r]=mvp[r]*v[0]+mvp[4+r]*v[1]+mvp[8+r]*v[2]+mvp[12+r]*v[3];
 const rect=stage.getBoundingClientRect();
 return {x:(o[0]/o[3]*.5+.5)*rect.width,y:(.5-o[1]/o[3]*.5)*rect.height,behind:o[3]<=0};
}
function resize(){
 const r=stage.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
 canvas.width=r.width*dpr;canvas.height=r.height*dpr;gl.viewport(0,0,canvas.width,canvas.height);
}
function draw(){
 resize();
 if(spinning)yaw+=.012;
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 const {buf,count}=buildBuffer(),{mv,mvp}=matrices();
 gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 const stride=40;
 gl.enableVertexAttribArray(loc.p);gl.vertexAttribPointer(loc.p,3,gl.FLOAT,false,stride,0);
 gl.enableVertexAttribArray(loc.n);gl.vertexAttribPointer(loc.n,3,gl.FLOAT,false,stride,12);
 gl.enableVertexAttribArray(loc.c);gl.vertexAttribPointer(loc.c,3,gl.FLOAT,false,stride,24);
 gl.enableVertexAttribArray(loc.a);gl.vertexAttribPointer(loc.a,1,gl.FLOAT,false,stride,36);
 gl.uniformMatrix4fv(loc.mvp,false,mvp);gl.uniformMatrix4fv(loc.mv,false,mv);
 gl.depthMask(mode!=='xray'&&mode!=='inside');
 gl.drawArrays(gl.TRIANGLES,0,count);
 gl.depthMask(true);
 updateLabels();
 requestAnimationFrame(draw);
}
function updateLabels(){
 labelsEl.innerHTML='';
 if(!labelsOn||focused)return;
 for(const piece of PIECES){
  let p=[...piece.label];
  if(mode==='exploded')p[2]+=explodeZ[piece.id];
  if(selected.has(piece.id))p[0]+=190;
  const s=project(p);if(s.behind)continue;
  const el=document.createElement('div');el.className='label';el.textContent=piece.name;
  el.style.left=(s.x+58)+'px';el.style.top=s.y+'px';labelsEl.appendChild(el);
 }
 if(!focused){
  let subIdx=0;for(const sub of SUBPIECES){subIdx++;
   if(!selected.has(sub.piece))continue;
   const s=project(sub.center);if(s.behind)continue;
   const el=document.createElement('div');el.className='label sub-label';el.textContent=sub.name;
   el.style.left=(s.x-105-(subIdx%2)*46)+'px';el.style.top=(s.y+((subIdx%3)-1)*22)+'px';labelsEl.appendChild(el);
  }
 }
}
// interaction
let dragging=false,moved=0,lastX=0,lastY=0,pinch=0;
stage.addEventListener('pointerdown',e=>{dragging=true;moved=0;lastX=e.clientX;lastY=e.clientY;stage.setPointerCapture(e.pointerId);});
stage.addEventListener('pointermove',e=>{
 if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;moved+=Math.abs(dx)+Math.abs(dy);
 yaw+=dx*.012;pitch=Math.max(-1.15,Math.min(1.15,pitch+dy*.008));lastX=e.clientX;lastY=e.clientY;
});
stage.addEventListener('pointerup',e=>{
 dragging=false;
 if(moved<6)pick(e);
});
stage.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.45,Math.min(3.2,zoom*(e.deltaY<0?1.12:.89)));},{passive:false});
stage.addEventListener('touchmove',e=>{
 if(e.touches.length===2){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
  if(pinch)zoom=Math.max(.45,Math.min(3.2,zoom*d/pinch));pinch=d;}
},{passive:true});
stage.addEventListener('touchend',()=>pinch=0);
function pick(e){
 const r=stage.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 if(!focused){
  let subIdx=0;for(const sub of SUBPIECES){subIdx++;
   if(!selected.has(sub.piece))continue;
   const s=project(sub.center);
   if(Math.hypot(x-s.x,y-s.y)<70){focusSub(sub.id);return;}
  }
 }
 let best=null,bestD=1e9;
 for(const piece of PIECES){
  const a=project([0,0,piece.z[0]]),b=project([0,0,piece.z[1]]);
  // distance point to segment
  const vx=b.x-a.x,vy=b.y-a.y,wx=x-a.x,wy=y-a.y;
  const t=Math.max(0,Math.min(1,(wx*vx+wy*vy)/(vx*vx+vy*vy||1)));
  const d=Math.hypot(x-(a.x+vx*t),y-(a.y+vy*t));
  if(d<bestD){bestD=d;best=piece;}
 }
 if(best&&bestD<95)selectPiece(best.id);
}
function selectPiece(id){
 focused=null;
 if(selected.has(id))selected.delete(id);else selected.add(id);
 const piece=PIECES.find(p=>p.id===id);
 if(selected.size===0){
  document.getElementById('pieceTitle').textContent='Whole cane';
  document.getElementById('pieceText').textContent='Click sections to take multiple pieces off at once. Small labeled pieces appear inside opened sections — click one to zoom in on only that piece.';
  document.getElementById('pieceList').innerHTML='';
 }else{
  document.getElementById('pieceTitle').textContent=[...selected].map(x=>PIECES.find(p=>p.id===x).name).join(' + ')+' open';
  document.getElementById('pieceText').textContent=piece.text+' Click another section to take that piece off too. Click a small labeled piece inside to zoom in on only it.';
  document.getElementById('pieceList').innerHTML=piece.list.map(x=>`<li>${x}</li>`).join('');
 }
 document.querySelectorAll('#pieceButtons button').forEach(b=>b.classList.toggle('active',selected.has(b.dataset.piece)));
}
function focusSub(id){
 focused=id;zoom=2.7;yaw=-.45;pitch=.12;
 const sub=SUBPIECES.find(x=>x.id===id);
 document.getElementById('pieceTitle').textContent=sub.name;
 document.getElementById('pieceText').textContent=sub.text;
 document.getElementById('pieceList').innerHTML=sub.list.map(x=>`<li>${x}</li>`).join('')+'<li><strong>Press Put piece back to see the whole cane again.</strong></li>';
}
window.focusCaneSub=focusSub;
window.selectCanePiece=selectPiece;
document.querySelectorAll('.mode').forEach(b=>b.onclick=()=>{
 mode=b.dataset.mode;document.querySelectorAll('.mode').forEach(x=>x.classList.toggle('active',x===b));
});
document.getElementById('zoomIn').onclick=()=>zoom=Math.min(3.2,zoom*1.2);
document.getElementById('zoomOut').onclick=()=>zoom=Math.max(.45,zoom/1.2);
document.getElementById('resetBtn').onclick=()=>{yaw=-.55;pitch=.18;zoom=1;selected.clear();focused=null;document.querySelectorAll('#pieceButtons button').forEach(b=>b.classList.remove('active'));
 document.getElementById('pieceTitle').textContent='Whole cane';
 document.getElementById('pieceText').textContent='Click a section. The piece pulls away and its inside mechanism is shown.';
 document.getElementById('pieceList').innerHTML='';};
document.getElementById('spinBtn').onclick=e=>{spinning=!spinning;e.target.classList.toggle('active',spinning);};
document.getElementById('labelsBtn').onclick=e=>{labelsOn=!labelsOn;e.target.classList.toggle('active',labelsOn);};
document.getElementById('putBack').onclick=()=>document.getElementById('resetBtn').click();
draw();
})();
