// Node.js, no dependencies. Run from repository root: node tools/armor_archer.js
const fs = require('node:fs');
const path = require('node:path');
const make = ()=>{
const S=256,K=3,N=S*K;
// Sky Archer V4.4: swept-back temple feather fans, softer ivory and gold, celestial emblems, traveling glints.
// V4.5: animate the actual opaque armor texture independently of the emissive layer.
const pal=["000000","3c2520","8b541f","b87925","e6a739","ffd363","fff1b0","fffdf4","eee6e3","d1c7d9","a89ab7","786b8d","4b3027","86512d","bd844b","fff9df","e7c686","443b55","83738e","b3a5bf","f8ecd5","fff7ca","f4ae29","583b28","c7a19a"];
const slots={HEAD:{},CHEST:{},LEGS:{},FEET:{}};
const baseParts={head:[0,0,0],hat:[0,0,0],body:[0,0,0],right_arm:[-5,2,0],left_arm:[5,2,0],right_leg:[-1.9,12,0],left_leg:[1.9,12,0]};
const children={HEAD:[],CHEST:[],LEGS:[],FEET:[]};
const b=(slot,part,x,y,z,w,h,d,mat,inflate=0)=>{if(![w,h,d].every(v=>Number.isInteger(v)&&v>0))throw Error("nonintegral UV");(slots[slot][part]??=[]).push({x,y,z,w,h,d,mat,inflate});};
const child=(slot,parent,name,point,rot=[0,0,0])=>{children[slot].push({parent,name,point,rot});slots[slot][name]??=[];return name;};
const H=(...a)=>b("HEAD","head",...a), C=(...a)=>b("CHEST","body",...a), L=(...a)=>b("LEGS","body",...a);
const mirror=(s,x,w)=>s===1?x:-x-w;
H(-4.5,-8.55,-4.5,9,2,9,"goldPlate",.06);
H(-4.5,-7.15,3.55,9,7,1,"goldPlate",.10);
H(-4.72,-7.2,-4.4,1,7,8,"goldPlate",.06);
H(3.72,-7.2,-4.4,1,7,8,"goldPlate",.06);
H(-4.5,-7.7,-4.75,9,2,1,"brow",.04);
H(-1,-8.95,-5.02,2,4,1,"gold",.04);
H(-.5,-5.6,-5.05,1,2,1,"shine",.025);
for(const s of [-1,1]){
 const m=(x,w)=>mirror(s,x,w);
 H(m(2.6,2),-5.8,-4.76,2,5,1,"goldPlate",.05);
 H(m(3.1,1),-1.7,-4.94,1,1,1,"shine",.025);
 H(m(4.02,1),-5.9,-2.4,1,3,4,"gold",.10);
 H(m(4.55,1),-5.2,-1.2,1,2,2,"gem",.06);
}
// A feather is a continuous stepped vane, not a rectangle followed by an exposed shaft.
// A narrow base is concealed by coverts; a wide, long blade narrows gradually near the tip.
// Segment textures share the same longitudinal coordinates, so there are no transverse outlines at joins.
function feather(slot,parent,name,point,angle,width,length,depth,mat="feather",pitch=0){
 const n=child(slot,parent,name,point,[pitch,0,angle]);
 const sign=name.includes("_-1_")?-1:1;
 const root=Math.max(1,Math.floor(length*.13)), tip=Math.max(1,Math.floor(length*.08));
 const taper=Math.max(1,Math.floor(length*.13)), shoulder=Math.max(1,Math.floor(length*.22));
 const broad=length-root-tip-taper-shoulder;
 if(broad<1)throw Error("feather too short "+name);
 const spans=[[root,width-1,1],[broad,width,1],[shoulder,width,0.86],[taper,Math.max(2,width-1),0.70],[tip,1,0.50]];
 // On long feathers the last two steps have a wider penultimate segment and a very short rounded tip.
 // All sections meet exactly in Y; their shallow relief is centered around the same feather plane.
 let y=0;
 for(let i=0;i<spans.length;i++){
  const [h,w,profile]=spans[i];
  const sweep=sign*.33*(y/length)*(y/length);
  b(slot,n,sweep-w/2,y,-depth/2,w,h,depth,mat,0);
  const box=slots[slot][n].at(-1);
  box.featherStart=y;box.featherLength=length;box.featherProfile=profile;
  box.firstFeatherSegment=i===0;box.lastFeatherSegment=i===spans.length-1;
  box.featherSeed=Array.from(name).reduce((sum,c)=>sum+c.charCodeAt(0),0)%5;
  y+=h;
 }
 if(y!==length)throw Error("feather length changed");
}

function normalized(v){const l=Math.hypot(...v);return v.map(x=>x/l);}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function featherBasis(s,up,back,out){
 const Y=normalized([s*out,-up,back]),X=normalized(cross(Y,[s,0,0])),Z=cross(X,Y);
 return [Math.atan2(Y[2],Z[2]),Math.asin(-X[2]),Math.atan2(X[1],X[0])];
}
for(const s of [-1,1])for(let i=0;i<5;i++){
 feather("HEAD","head","temple_"+s+"_"+i,[s*(4.85+i*.055),-5.0+i*.26,-.95+i*.10],0,3,[6,7,7,6,5][i],2,"feather",0);
 children.HEAD.at(-1).rot=featherBasis(s,[.88,.75,.60,.44,.28][i],[.52,.68,.82,.92,1][i],[.26,.28,.31,.34,.36][i]);
}
const halo=child("HEAD","head","halo",[0,-13.5,0]);
for(const [x,z,w,d] of [[-3,-6,6,1],[-3,5,6,1],[-6,-3,1,6],[5,-3,1,6],[-5,-5,2,1],[3,-5,2,1],[-5,4,2,1],[3,4,2,1],[-5,-4,1,1],[4,-4,1,1],[-5,3,1,1],[4,3,1,1]])b("HEAD",halo,x,-.4,z,w,1,d,"halo",.01);
for(const [x,z,w,d] of [[-1,-6,2,1],[5,-1,1,2],[-1,5,2,1],[-6,-1,1,2]])b("HEAD",halo,x,-.61,z,w,1,d,"gem",0);
C(-4,0,-2,8,11,4,"underBody",.66);
C(-4,.25,-2.85,8,8,1,"breast",.20);
C(-3.1,6.6,-3.04,6,3,1,"rib",.13);
const chestJewel=child("CHEST","body","chest_jewel",[0,3.55,-3.65],[0,0,Math.PI/4]);
b("CHEST",chestJewel,-1.5,-1.5,-.35,3,3,1,"medallion",.06);
b("CHEST",chestJewel,-1,-1,-.70,2,2,1,"gem",.02);
C(-.5,.9,-3.88,1,5,1,"star",.025);
C(-2.5,3.05,-3.92,5,1,1,"star",.025);
C(-4,.6,2.7,8,8,1,"backplate",.11);
C(-2.5,1.1,3.65,5,3,1,"goldPlate",.14);
C(-.7,1.5,4.7,1,2,1,"gem",.04);
for(const s of [-1,1]){
 const m=(x,w)=>mirror(s,x,w);
 C(m(2.55,1),.25,-3.25,1,3,1,"gold",.04);
 C(m(2.75,1),4.3,-3.16,1,4,1,"goldPlate",.06);
 const arm=s===1?"left_arm":"right_arm",ax=s===1?-1:-3;
 b("CHEST",arm,ax,-2,-2,4,11,4,"underArm",.50);
 b("CHEST",arm,ax-.55,-2.45,-2.55,5,3,5,"pauldron",.35);
 b("CHEST",arm,ax-.35,.20,-2.7,5,2,5,"pauldron",.17);
 b("CHEST",arm,ax+.2,-2.78,-1.7,3,2,4,"ivory",.18);
 b("CHEST",arm,ax-.1,4.9,-2.35,4,5,4,"bracer",.70);
 b("CHEST",arm,ax+.65,5.45,-3.24,2,3,1,"medallion",.03);
 b("CHEST",arm,ax+1.15,6.45,-3.8,1,1,1,"gem",.06);
 const wing=child("CHEST","body",s===1?"wing_left":"wing_right",[s*2.7,1.4,4.5]);
 b("CHEST",wing,m(0,4),-1,0,4,5,3,"goldPlate",.13);
 for(let i=0;i<9;i++){
 const x=[1,2.7,4.5,6.5,8.5,10.5,12.4,14.2,15.6][i],y=[1,-1.5,-3.6,-5,-5.8,-5.6,-4.3,-2.5,-.4][i],len=[12,15,18,21,23,23,22,20,16][i];
 feather("CHEST",wing,"primary_"+s+"_"+i,[s*x,y,.9+i*.20],-s*(.12+i*.027),4,len,3,"feather",-.075+i*.015);
 }
 for(let i=0;i<8;i++){
 const x=.8+i*1.95,y=[0,-1.5,-3.5,-4.5,-4.8,-4.4,-3,-1.7][i],len=[8,10,12,14,14,13,11,8][i];
 for(const back of [false,true]) feather("CHEST",wing,"secondary_"+s+"_"+i+"_"+back,[s*x,y,back?3.15+i*.15:-1.25+i*.12],-s*(.20+i*.045),4,len,2,"feather",back?.14:-.10);
 }
 for(let i=0;i<7;i++){
 const x=1.5+i*1.95,y=[3.5,1.4,-.5,-1.9,-1.8,-.4,1.5][i];
 feather("CHEST",wing,"rear_"+s+"_"+i,[s*x,y,4.1+i*.12],-s*(.22+i*.045),3,[6,7,8,9,9,8,6][i],2,"covert",.11);
 }
 for(let i=0;i<6;i++){
 const x=.7+i*2.1,y=[-1.3,-3,-4.5,-5.2,-5.0,-3.7][i];
 for(const back of [false,true])feather("CHEST",wing,"covert_"+s+"_"+i+"_"+back,[s*x,y,back?4.4+i*.12:-2.3+i*.10],-s*(.32+i*.04),3,6+(i%3),2,"covert",back?.14:-.12);
 }
}
L(-4,9,-2,8,2,4,"leather",.82);
const beltJewel=child("LEGS","body","belt_jewel",[0,10.05,-3.75],[0,0,Math.PI/4]);
b("LEGS",beltJewel,-1.5,-1.5,-.20,3,3,1,"medallion",.06);
b("LEGS",beltJewel,-1,-1,-.62,2,2,1,"gem",.03);
for(const s of [-1,1]){
 const leg=s===1?"left_leg":"right_leg",m=(x,w)=>mirror(s,x,w);
 b("LEGS",leg,-2,0,-2,4,8,4,"underLeg",.35);
 b("LEGS",leg,-1.5,.1,-2.65,3,5,1,"greave",.08);
 // mirrored inner tabard halves: local coordinates face the center of the player
 b("LEGS",leg,m(-1.9,2),-.2,-3.35,2,7,1,"tabard",.04);
 b("LEGS",leg,m(-1.75,1),6.6,-3.43,1,2,1,"tabard",.025);
 b("LEGS",leg,m(1.7,1),-.25,-2.0,1,6,4,"tabard",.12);
 b("LEGS",leg,-1.5,.15,2.4,3,5,1,"tabard",.09);
 b("LEGS",leg,-1,5.5,-2.75,2,2,1,"medallion",.04);
 b("FEET",leg,-2,7,-2,4,5,4,"greave",.42);
 b("FEET",leg,-2,9.4,-3.5,4,2,2,"toe",.33);
 b("FEET",leg,-2,11,-3.5,4,1,6,"sole",.35);
 b("FEET",leg,-2,7,-2,4,1,4,"goldPlate",.50);
 b("FEET",leg,-1,8.2,-2.72,2,2,1,"medallion",.03);
}
// Keep UV allocations stable, but compress the physical feather cross-section.
for(const slot of ["HEAD","CHEST"]){
 const factor=slot==="HEAD"?.27:.34;
 for(const c of children[slot]){
  if(!/^(temple_|primary_|secondary_|covert_|rear_)/.test(c.name))continue;
  if(slot==="CHEST")c.point[2]=1.05+(c.point[2]-1.05)*.34;
  if(slot==="CHEST")c.rot[0]*=.48;
  for(const box of slots[slot][c.name]){
   if(box.mat==="quill"){box.skip=true;continue;}
   const midZ=(box.z+box.d/2)*factor;
   box.z=midZ-box.d/2;
   box.zInflate=(box.d*factor*(box.featherProfile??1)-box.d)/2+box.inflate;
  }
 }
}
for(const wing of ["wing_left","wing_right"])for(const box of slots.CHEST[wing]){box.z-=.30;box.zInflate=-.55;}
for(const arm of ["left_arm","right_arm"])for(const box of slots.CHEST[arm]){
 if(box.mat==="medallion"||box.mat==="gem")box.skip=true;
 if(box.mat==="bracer")box.mat="bracerPlain";
}
for(const slot of ["CHEST","LEGS"])for(const box of slots[slot].body)
 if(box.mat==="medallion")box.glint=true;
const gold=[2,3,4,5,6],white=[11,10,9,8,7],dark=[17,11,18,19,9];
function facePixel(mat,face,x,y,w,h,box){
 const u=(x+.5)/w,v=(y+.5)/h,c=Math.abs(u-.5)*2,rim=x===0||x===w-1||y===0||y===h-1,inner=x===1||x===w-2||y===1||y===h-2,front=face==="front"||face==="back",vertical=face!=="top"&&face!=="bottom",shade=face==="top"?1:face==="bottom"?-1:0;
 const choose=(p,q)=>p[Math.max(0,Math.min(4,q+shade))];
 if(mat==="halo")return face==="bottom"?5:face==="top"?21:6;
 if(mat==="gem")return rim?4:(c+Math.abs(v-.5)*2>.85?22:21);
 if(mat==="shine")return rim?4:6;
 if(mat==="star")return rim?4:21;
 if(["gold","goldPlate","brow","sole"].includes(mat)){
  if(rim)return 2;if(inner)return y===1?6:3;
  if(mat==="goldPlate"||mat==="brow"){
   if(front&&w>=10&&h>=7&&Math.abs(v-(.20+.36*c))<.055)return 6;
   if(front&&w>=10&&h>=7&&Math.abs(v-(.28+.36*c))<.055)return 2;
   if(c<.13)return 5;
  }
  return choose(gold,v>.76?1:Math.abs(u+.52*v-.58)<.13?4:v<.34?3:2);
 }
 if(mat==="leather"){
  if(rim)return 1;
  return (x%5===1&&y===2)?5:(y===1||v<.25?13:v>.72?12:14);
 }
 if(["underBody","underArm","underLeg"].includes(mat)){
  // Ivory woven lining, with long connected folds instead of the old purple checker pattern.
  const fold=Math.abs(u-.24)<.065||Math.abs(u-.76)<.065;
  const seam=c>.87;
  if(face==="bottom")return 10;
  if(face==="top")return 8;
  if(seam)return 10;
  if(mat==="underArm"&&v>.35&&v<.55){
   const band=(v-.35)/.20;
   if(band<.13||band>.87)return 10;
   if(band<.26||band>.74)return 8;
   return fold?9:7;
  }
  if(fold)return 9;
  if(Math.abs(u-.42)<.12)return 7;
  if(v>.90)return 9;
  return 8;
 }
 if(["feather","covert","quill"].includes(mat)){
  // A soft ivory vane: the longitudinal rachis is painted, never an exposed rod.
  if(mat==="quill")return 8;
  const t=(box.featherStart+(y+.5)/K)/box.featherLength;
  if(face==="top"||face==="bottom")return box.lastFeatherSegment?8:9;
  if(!front)return t>.83?9:8;
  const axis=Math.abs(u-.5)*2;
  const edge=x===0||x===w-1;
  if(edge)return 9;
  // Diagonal barb texture stays aligned along the whole feather, not each box.
  const barb=(Math.floor(t*box.featherLength*K+axis*4+box.featherSeed)%9===0);
  if(axis<.17)return 7;
  if(t>.94)return 8;
  if(axis>.72)return barb?10:9;
  if(axis>.46)return barb?9:8;
  return barb?8:(mat==="covert"?20:7);
 }
 if(mat==="medallion"){
  if(rim)return 2;const d=c+Math.abs(v-.5)*2;
  return d>.96?3:d>.62?5:d>.36?22:21;
 }
 if(mat==="tabard"){
  if(x===0||x===w-1||y===h-1)return 2;
  if(x===1||x===w-2||y===h-2)return 5;
  return choose(white,c>.68?2:c<.21?4:3);
 }
 if(rim)return 10;if(inner)return (y===1||x===1)?6:4;
 if(mat==="breast"&&front){
  const line=.12+.48*(1-c);
  if(Math.abs(v-line)<.07)return 5;
  if(Math.abs(v-line-.09)<.05)return 3;
  if(v>.69&&Math.abs(v-(.78+.12*(1-c)))<.055)return 10;
  if(c<.13&&v>.44&&v<.82)return 6;
 }
 if(["bracer","greave","backplate"].includes(mat)&&front&&w>=9&&h>=9){
  const diamond=c+Math.abs(v-.48)*2;
  if(diamond>.53&&diamond<.76)return 5;if(diamond<.29)return 6;
  if(diamond>.76&&diamond<.90)return 10;
 }
 if(["pauldron","toe","rib","bracerPlain"].includes(mat)){if(v>.69&&v<.87)return 5;if(v>=.87)return 3;}
 return choose(white,v>.79?1:v>.62?2:c>.74?2:Math.abs(u+.33*v-.54)<.17?4:3);
}
function atlas(parts){
 const pixels=new Uint8Array(N*N),glow=new Uint8Array(N*N),coverage=new Uint8Array(N*N),glints=Array.from({length:6},()=>new Uint8Array(N*N)), surfaceMasks=Array.from({length:6},()=>new Uint8Array(N*N));let u=0,v=0,row=0;
 for(const boxes of Object.values(parts))for(const box of boxes){
  const {w,h,d,mat}=box,W=2*(w+d),T=h+d;
  if(u+W>S){u=0;v+=row+1;row=0;}
  if(v+T>S)throw Error("atlas overflow "+v+" "+T);
  if(![box.x,box.y,box.z,box.inflate,box.zInflate??box.inflate].every(Number.isFinite)||d+2*(box.zInflate??box.inflate)<=0)throw Error("invalid cube dimensions");
  box.u=u;box.v=v;row=Math.max(row,T);u+=W+1;
  const faces=[[box.u+d,box.v,w,d,"top"],[box.u+d+w,box.v,w,d,"bottom"],[box.u,box.v+d,d,h,"side"],[box.u+d,box.v+d,w,h,"front"],[box.u+d+w,box.v+d,d,h,"side"],[box.u+2*d+w,box.v+d,w,h,"back"]];
  for(const [fx,fy,fw,fh,face] of faces)for(let y=0;y<fh*K;y++)for(let x=0;x<fw*K;x++){
   const ix=(fy*K+y)*N+fx*K+x,col=facePixel(mat,face,x,y,fw*K,fh*K,box);
   if(ix<0||ix>=pixels.length||coverage[ix]||!Number.isInteger(col)||col<=0||col>=pal.length)throw Error("unpainted/overlapping UV "+mat+" "+face+" "+ix);
   coverage[ix]=1;pixels[ix]=col;
   if(!box.skip){
    if(mat==="halo"||mat==="gem"||mat==="star")glow[ix]=col===2||col===4?0:col;
    if(box.glint&&(face==="front")&&col!==2&&col!==3){
      const U=(x+.5)/(fw*K),V=(y+.5)/(fh*K);
      const diamond=Math.abs(U-.5)+Math.abs(V-.5);
      if(diamond<.29||Math.abs(U+V-.77)<.10)glow[ix]=col===21?21:6;
    }
    const metallic=["gold","goldPlate","brow","medallion","gem","sole","shine","star","halo"].includes(mat);
    const trimmed=["breast","backplate","pauldron","bracerPlain","greave","tabard"].includes(mat);
    if((metallic||trimmed)&&((metallic&&[2,3,4,5,6,21,22].includes(col))||(trimmed&&[3,4,5,6,21,22].includes(col)))){
      const U=(x+.5)/(fw*K),V=(y+.5)/(fh*K);
      const phase=((box.u*3+box.v*5)%9)*.022;
      for(let f=0;f<6;f++){
        const sweep=.05+f*.32;
        const dist=Math.abs(U+.62*V+phase-sweep);
        if(dist<.115)surfaceMasks[f][ix]=7;
        else if(dist<.21)surfaceMasks[f][ix]=6;
        else if(dist<.28&&[2,3,4].includes(col))surfaceMasks[f][ix]=5;
      }
    }
    if(["gold","goldPlate","brow","breast","backplate","pauldron","bracerPlain","greave","medallion","gem","sole","tabard","shine","star","halo"].includes(mat)&&["front","back","side","top"].includes(face)&&[4,5,6,21,22].includes(col)){
      const U=(x+.5)/(fw*K),V=(y+.5)/(fh*K);
      const phase=((box.u*3+box.v*5)%11)*.035;
      for(let f=0;f<6;f++){const sweep=-.1+f*.34;const dist=Math.abs(U+.55*V+phase-sweep);if(dist<.10)glints[f][ix]=21;else if(dist<.17)glints[f][ix]=5;}
    }
   }
  }
 }
 for(const frame of glints)for(let i=0;i<frame.length;i++)if(!frame[i])frame[i]=glow[i];
 const surface=surfaceMasks.map(mask=>{const frame=pixels.slice();for(let i=0;i<mask.length;i++)if(mask[i])frame[i]=mask[i];return frame;});
 const changes=surface.map(frame=>frame.reduce((sum,c,i)=>sum+(c!==pixels[i]?1:0),0));
 if(changes.some(n=>n<10))throw Error("invisible armor highlight frame: "+changes);
 return {pixels,glow,glints,surface,changes,painted:coverage.reduce((a,b)=>a+b,0)};
}
function png(p,w,h){
 const be=n=>[n>>>24&255,n>>>16&255,n>>>8&255,n&255],crcTable=Array.from({length:256},(_,i)=>{let c=i;for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
 const chunk=(type,data)=>{const a=[...type].map(x=>x.charCodeAt(0)).concat(Array.from(data));let c=0xffffffff;for(const k of a)c=crcTable[(c^k)&255]^(c>>>8);return [...be(data.length),...a,...be((c^0xffffffff)>>>0)];};
 const raw=new Uint8Array((w+1)*h);for(let y=0;y<h;y++)raw.set(p.subarray(y*w,(y+1)*w),y*(w+1)+1);
 const z=[0x78,0x01];let bits=0,nbit=0;
 const put=(v,n)=>{bits|=v<<nbit;nbit+=n;while(nbit>=8){z.push(bits&255);bits>>>=8;nbit-=8;}};
 const rev=(v,n)=>{let r=0;for(let i=0;i<n;i++)r=r*2+((v>>i)&1);return r;};
 const lit=x=>{if(x<=143)put(rev(x+48,8),8);else if(x<=255)put(rev(x-144+400,9),9);else if(x<=279)put(rev(x-256,7),7);else put(rev(x-280+192,8),8);};
 const lb=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],le=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
 put(3,3);
 for(let i=0;i<raw.length;){let n=0;if(i>0&&raw[i]===raw[i-1])while(n<258&&i+n<raw.length&&raw[i+n]===raw[i-1])n++;if(n>=3){let k=lb.length-1;while(lb[k]>n)k--;lit(257+k);put(n-lb[k],le[k]);put(0,5);i+=n;}else{lit(raw[i]);i++;}}
 lit(256);if(nbit)z.push(bits&255);
 let a=1,d=0;for(const k of raw){a=(a+k)%65521;d=(d+a)%65521;}z.push(...be((d<<16)|a));
 const pl=pal.flatMap(s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16)));
 return Uint8Array.from([137,80,78,71,13,10,26,10,...chunk("IHDR",[...be(w),...be(h),8,3,0,0,0]),...chunk("PLTE",pl),...chunk("tRNS",[0]),...chunk("IDAT",z),...chunk("IEND",[])]);
}
function icon(slot){
 const n=48,p=new Uint8Array(n*n);
 function dot(x,y,c){if(x>=0&&y>=0&&x<n&&y<n)p[y*n+x]=c;}
 function poly(points,c){for(let y=0;y<n;y++)for(let x=0;x<n;x++){let hit=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,b]=points[i],[d,e]=points[j];if((b>y+.5)!=(e>y+.5)&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)hit=!hit;}if(hit)dot(x,y,c);}}
 function rect(x,y,w,h,c){poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c);}
 function diamond(x,y,r){poly([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],2);poly([[x,y-r+2],[x+r-2,y],[x,y+r-2],[x-r+2,y]],5);dot(x,y,21);}
 function wing(side,x,y,size){for(let i=0;i<6;i++){const a=x+side*i*size*.43,b=y+i*size*.23,polypts=[[a,b],[a+side*size*.6,b-size*.35],[a+side*size,b+size*.22],[a+side*size*.25,b+size*1.3],[a,b+size*.9]];poly(polypts,11);poly([[a+side,b],[a+side*size*.55,b-size*.22],[a+side*size*.77,b+size*.21],[a+side*size*.23,b+size*1.1]],8);}}
 if(slot==="HEAD"){
  wing(-1,15,17,4);wing(1,33,17,4);
  poly([[13,15],[17,11],[31,11],[35,15],[35,34],[29,34],[29,25],[19,25],[19,34],[13,34]],1);
  poly([[14,15],[18,12],[30,12],[34,15],[34,32],[30,32],[30,23],[18,23],[18,32],[14,32]],4);
  poly([[15,16],[18,14],[30,14],[33,16],[29,19],[24,22],[19,19]],5);
  rect(23,12,3,13,6);rect(15,24,2,7,6);rect(31,24,2,7,3);
  poly([[15,7],[20,4],[28,4],[33,7],[28,10],[20,10]],5);poly([[19,7],[22,6],[26,6],[29,7],[26,8],[22,8]],0);rect(21,4,6,1,21);
 }else if(slot==="CHEST"){
  wing(-1,16,12,5);wing(1,32,12,5);
  poly([[14,9],[20,9],[24,13],[28,9],[34,9],[40,14],[37,25],[33,25],[33,39],[15,39],[15,25],[11,25],[8,14]],1);
  poly([[15,10],[20,10],[24,15],[28,10],[33,10],[38,14],[36,23],[31,23],[31,37],[17,37],[17,23],[12,23],[10,14]],8);
  poly([[16,14],[24,19],[32,14],[30,20],[24,24],[18,20]],4);
  poly([[17,15],[24,20],[31,15],[24,22]],6);
  rect(16,31,16,5,12);rect(16,31,16,1,5);diamond(24,22,5);diamond(24,33,3);
  rect(11,20,6,2,5);rect(31,20,6,2,5);
 }else if(slot==="LEGS"){
  poly([[12,8],[36,8],[37,18],[35,40],[25,40],[24,25],[23,40],[13,40],[11,18]],1);
  rect(13,10,22,7,13);rect(14,18,9,20,9);rect(25,18,9,20,9);
  poly([[15,17],[24,17],[21,35],[14,29]],5);poly([[17,18],[22,18],[20,32],[16,28]],7);
  poly([[24,17],[33,17],[34,29],[27,35]],5);poly([[26,18],[31,18],[32,28],[28,32]],7);diamond(24,13,5);
  rect(14,34,8,2,5);rect(26,34,8,2,5);
 }else{
  for(const x of [10,25]){
   poly([[x,10],[x+12,10],[x+13,29],[x+16,33],[x+16,40],[x-2,40],[x-2,33],[x,28]],1);
   rect(x+1,12,10,18,9);rect(x+2,13,8,15,8);rect(x,12,12,3,5);
   poly([[x,30],[x+10,29],[x+14,34],[x+14,37],[x,37]],7);rect(x,37,15,2,4);diamond(x+6,21,4);
  }
 }
 return p;
}
const audit={};const pngs={};for(const [slot,parts] of Object.entries(slots)){const key={HEAD:"head",CHEST:"chest",LEGS:"legs",FEET:"feet"}[slot];const item={HEAD:"helmet",CHEST:"chestplate",LEGS:"leggings",FEET:"boots"}[slot];const a=atlas(parts);audit[slot]={boxes:Object.values(parts).flat().filter(b=>!b.skip).length,paintedTexels:a.painted,feathers:children[slot].filter(c=>/^(primary_|secondary_|covert_|temple_|rear_)/.test(c.name)).length};pngs["textures/models/armor/archer_"+key+".png"]=png(a.pixels,N,N);pngs["textures/models/armor/archer_"+key+"_glow.png"]=png(a.glow,N,N);for(let f=0;f<6;f++)pngs["textures/models/armor/archer_"+key+"_glint_"+f+".png"]=png(a.glints[f],N,N);for(let f=0;f<6;f++)pngs["textures/models/armor/archer_"+key+"_shine_"+f+".png"]=png(a.surface[f],N,N);audit[slot].surfaceChangedPixels=a.changes;pngs["textures/item/archer_"+item+".png"]=png(icon(slot),48,48);}
const num=x=>Number(x).toFixed(3).replace(/0+$/,"").replace(/\.$/,".0")+"F";
const args=a=>a.map(num).join(", ");
const builder=boxes=> "CubeListBuilder.create()"+(boxes??[]).filter(o=>!o.skip).map(o=>`\n                    .texOffs(${o.u}, ${o.v}).addBox(${args([o.x,o.y,o.z,o.w,o.h,o.d])}, new CubeDeformation(${o.zInflate===undefined?num(o.inflate):args([o.inflate,o.inflate,o.zInflate])}))`).join("");
const java=`package dev.tinyrelics.client;
import java.util.EnumMap;
import java.util.Map;
import net.minecraft.client.model.HumanoidModel;
import net.minecraft.client.model.geom.PartPose;
import net.minecraft.client.model.geom.builders.*;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.LivingEntity;

/** Generated by tools/armor_archer.js. White-gold Sky Archer armor, articulated back wings. */
public final class ArcherArmorModels {
    private static final Map<EquipmentSlot, HumanoidModel<LivingEntity>> MODELS = new EnumMap<>(EquipmentSlot.class);
    private ArcherArmorModels() {}
    public static HumanoidModel<LivingEntity> get(EquipmentSlot slot, LivingEntity entity) {
        HumanoidModel<LivingEntity> model = MODELS.computeIfAbsent(slot, ArcherArmorModels::bake);
        if (slot == EquipmentSlot.HEAD) {
            model.head.getChild("halo").yRot = (entity.tickCount % 160) * ((float)Math.PI / 80.0F);
        }
        if (slot == EquipmentSlot.CHEST) {
            float sway = (float)Math.sin(entity.tickCount * 0.12F) * 0.07F;
            float spread = entity.isFallFlying() ? 0.65F : 0.22F;
            model.body.getChild("wing_left").yRot = -spread - sway;
            model.body.getChild("wing_right").yRot = spread + sway;
            model.body.getChild("wing_left").zRot = -0.07F - sway * 0.6F;
            model.body.getChild("wing_right").zRot = 0.07F + sway * 0.6F;
        }
        return model;
    }
    private static HumanoidModel<LivingEntity> bake(EquipmentSlot slot) {
        MeshDefinition mesh = new MeshDefinition();
        PartDefinition root = mesh.getRoot();
        switch (slot) {
${Object.entries(slots).map(([slot,parts])=>`            case ${slot} -> {\n${Object.entries(baseParts).map(([name,point])=>`                PartDefinition ${name} = root.addOrReplaceChild("${name}", ${builder(parts[name])}, PartPose.offset(${args(point)}));`).join("\n")}\n${children[slot].map(c=>`                PartDefinition ${c.name.replace(/-/g,"m")} = ${c.parent.replace(/-/g,"m")}.addOrReplaceChild("${c.name}", ${builder(parts[c.name])}, PartPose.offsetAndRotation(${args([...c.point,...c.rot])}));`).join("\n")}\n            }`).join("\n")}
            default -> throw new IllegalArgumentException("Not a humanoid armor slot: " + slot);
        }
        return new HumanoidModel<>(LayerDefinition.create(mesh, ${S}, ${S}).bakeRoot());
    }
}
`;
return {pngs,java,audit};
};
const {pngs,java}=make();
for(const project of ['forge-1.20.1','neoforge-1.21.1']){for(const [name,data] of Object.entries(pngs)){const file=path.join(project,'src/main/resources/assets/tinyrelics',name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data);}fs.writeFileSync(path.join(project,'src/main/java/dev/tinyrelics/client/ArcherArmorModels.java'),java);}
