// Node.js, no dependencies. Run from repository root: node tools/armor_archer.js
const fs = require('node:fs');
const path = require('node:path');
const make = ()=>{
const S=192,K=2,N=S*K;
const pal=["000000","49311f","80501e","bc791f","e9ab30","ffdb69","fff3bd","fffdf2","e7e2db","c4bfd5","9c93b4","706b88","553522","8f5c32","c88d48","fff9df","e7c686"];
const slots={HEAD:{},CHEST:{},LEGS:{},FEET:{}};
const baseParts={head:[0,0,0],hat:[0,0,0],body:[0,0,0],right_arm:[-5,2,0],left_arm:[5,2,0],right_leg:[-1.9,12,0],left_leg:[1.9,12,0]};
const b=(slot,part,x,y,z,w,h,d,mat,inflate=0)=>{(slots[slot][part]??=[]).push({x,y,z,w,h,d,mat,inflate});};
const H=(...a)=>b("HEAD","head",...a);
H(-4.7,-9,-4.7,9,2,9,"gold",.2);
H(-4.7,-7.2,3.8,9,7,1,"gold",.12);
H(-5,-7.3,-4.3,1,7,8,"gold",.12);
H(4,-7.3,-4.3,1,7,8,"gold",.12);
H(-4.4,-7.5,-5.1,8,2,1,"gold",.15);
H(-1,-9.6,-5.45,2,5,1,"shine",.05);
H(-4.5,-5.35,-5.25,2,5,1,"gold",.03);
H(2.5,-5.35,-5.25,2,5,1,"gold",.03);
for(const s of [-1,1]){
const x=(v,w)=>s===1?v:-v-w;
H(x(4.5,1),-6.7,-.8,1,3,3,"gold",.1);
for(let i=0;i<4;i++){H(x(5.15+i*.55,2),-7.4-i*1.1,-.55+i*.12,2,4,1,"feather",.04);}
}
for(const [x,z,w,d] of [[-3,-6,6,1],[-3,5,6,1],[-6,-3,1,6],[5,-3,1,6],[-5,-5,2,1],[3,-5,2,1],[-5,4,2,1],[3,4,2,1],[-5,-4,1,1],[4,-4,1,1],[-5,3,1,1],[4,3,1,1]])b("HEAD","halo",x,-13,z,w,1,d,"halo",.01);
for(const [x,z] of [[-1,-6],[5,-1],[-1,5],[-6,-1]])b("HEAD","halo",x,-13.35,z,2,1,1,"shine",0);
const C=(...a)=>b("CHEST","body",...a);
C(-4,0,-2,8,11,4,"ivory",.82);
C(-3.5,.4,-3.15,7,1,1,"gold",.05);
for(const s of [-1,1]){
const x=(v,w)=>s===1?v:-v-w;
for(let i=0;i<3;i++)C(x(2.5-i,1),1.2+i,-3.25,1,1,1,"gold",.04);
C(x(2.8,1),4.3,-3.2,1,4,1,"gold",.02);
const arm=s===1?"left_arm":"right_arm";const ax=s===1?-1:-3;
b("CHEST",arm,ax,-2,-2,4,11,4,"ivory",.52);
b("CHEST",arm,ax-.6,-2.5,-2.65,5,3,5,"ivory",.38);
b("CHEST",arm,ax-.6,.5,-2.65,5,1,5,"gold",.32);
b("CHEST",arm,ax-.25,5.1,-2.25,4,1,4,"gold",.76);
b("CHEST",arm,ax-.25,8,-2.25,4,2,4,"gold",.62);
const wing=s===1?"wing_left":"wing_right";
const wx=(v,w)=>s===1?v:-v-w;
b("CHEST",wing,wx(0,2),-1,0,2,4,2,"gold",.12);
// Three staggered rows of individual tapered feathers, with raised coverts on both faces.
for(let i=0;i<8;i++){
 const v=1+i*2, top=[0,-2,-4,-6,-6,-5,-3,-1][i],len=[12,15,19,23,23,21,17,13][i],z=.4+i*.13;
 b("CHEST",wing,wx(v,3),top,z,3,len-4,2,"feather",.02);
 b("CHEST",wing,wx(v+.4,2),top+len-4,z+.18,2,3,1,"feather",.02);
 b("CHEST",wing,wx(v+.8,1),top+len-1,z+.36,1,2,1,"feather",0);
}
for(let i=0;i<7;i++){
 const v=.6+i*2.15,top=[-1,-3,-5,-6,-5,-3,-1][i],len=[8,10,12,13,13,11,8][i];
 for(const z of [-1.15,2.1]){
 b("CHEST",wing,wx(v,3),top+1,z+i*.10,3,len-2,1,"feather",.03);
 b("CHEST",wing,wx(v+.5,2),top+len-1,z+i*.10,2,2,1,"feather",.01);
 }
}
for(let i=0;i<5;i++){
 const v=i*2.1,top=[-1,-3,-4,-4,-3][i];
 b("CHEST",wing,wx(v,3),top,-1.7+i*.1,3,4,1,"ivory",.06);
 b("CHEST",wing,wx(v,3),top,3+i*.10,3,4,1,"ivory",.06);
}

}
C(-2.5,1.1,3.1,5,3,1,"gold",.08);
C(-.7,1.5,4.35,1,2,1,"shine",.12);
const L=(...a)=>b("LEGS","body",...a);
L(-4,9,-2,8,2,4,"leather",.9);
L(-1,8.85,-3.3,2,2,1,"gold",.2);
L(-.5,9.3,-4.3,1,1,1,"shine",.1);
for(const s of [-1,1]){
const leg=s===1?"left_leg":"right_leg";
const x=(v,w)=>s===1?v:-v-w;
b("LEGS",leg,-2,0,-2,4,9,4,"ivory",.55);
b("LEGS",leg,-1.7,-.5,-3.1,3,7,1,"ivory",.08);
b("LEGS",leg,x(1.2,1),-.4,-3.3,1,6,1,"gold",.04);
b("LEGS",leg,x(.2,2),6,-3.05,2,1,1,"gold",.05);
b("LEGS",leg,x(2.2,1),-.6,-1.8,1,6,4,"ivory",.06);
b("LEGS",leg,x(2.45,1),5.4,-1.8,1,1,4,"gold",.04);
b("LEGS",leg,-1.8,-.4,2.4,3,6,1,"ivory",.06);
b("FEET",leg,-2,6,-2,4,6,4,"ivory",.85);
b("FEET",leg,-2.15,10,-3.45,4,2,2,"ivory",.45);
b("FEET",leg,-2.35,10.95,-3.7,4,1,6,"gold",.15);
b("FEET",leg,-2.2,6.1,-2.2,4,1,4,"gold",.95);
b("FEET",leg,-1.35,8.7,-3.15,2,1,1,"gold",.08);
}
const colors={halo:[5,6,15,15,15],gold:[2,3,4,5,6],shine:[3,4,5,6,15],ivory:[10,9,8,7,15],feather:[11,10,9,8,7],leather:[1,12,13,14,16]};
function atlas(parts){const pixels=new Uint8Array(N*N);let u=0,v=0,row=0;for(const boxes of Object.values(parts))for(const box of boxes){const {w,h,d,mat}=box,W=2*(w+d),T=h+d;if(u+W>S){u=0;v+=row+1;row=0;}if(v+T>S)throw Error("atlas overflow");box.u=u;box.v=v;row=Math.max(row,T);u+=W+1;const faces=[[box.u+d,box.v,w,d,"top"],[box.u+d+w,box.v,w,d,"bottom"],[box.u,box.v+d,d,h,"side"],[box.u+d,box.v+d,w,h,"front"],[box.u+d+w,box.v+d,d,h,"side"],[box.u+2*d+w,box.v+d,w,h,"back"]];for(const [fx,fy,fw,fh,face] of faces){for(let y=0;y<fh*K;y++)for(let x=0;x<fw*K;x++){let q=face==="top"?4:face==="bottom"?0:face==="side"?2:3;const edge=x===0||x===fw*K-1||y===fh*K-1;if(edge)q=Math.max(0,q-1);if(y===0)q=Math.min(4,q+1);if(mat==="feather"){q=y<fh*K*.2?3:y>fh*K*.85?1:4;if(x===0||x===fw*K-1)q=Math.max(0,q-2);if(x===Math.floor(fw*K/2)&&y%3!==0)q=Math.min(4,q+1);}else if(mat==="halo"){q=face==="bottom"?1:4;}else if(mat==="gold"||mat==="shine"){if(x===Math.floor(fw*K*.35))q=4;else if(Math.abs(x+y-fw*K*.65)<1.2)q=Math.min(4,q+1);}else if(mat==="ivory"&&face!=="top"&&y>fh*K*.7)q=Math.max(1,q-1);pixels[(fy*K+y)*N+fx*K+x]=colors[mat][q];}}}return pixels;}
function png(p,w,h){const be=n=>[n>>>24&255,n>>>16&255,n>>>8&255,n&255];let crcTable=Array.from({length:256},(_,i)=>{let c=i;for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});const chunk=(type,data)=>{const a=[...type].map(x=>x.charCodeAt(0)).concat(Array.from(data));let c=0xffffffff;for(const k of a)c=crcTable[(c^k)&255]^(c>>>8);return [...be(data.length),...a,...be((c^0xffffffff)>>>0)];};let raw=[];for(let y=0;y<h;y++){raw.push(0);for(let x=0;x<w;x++)raw.push(p[y*w+x]);}let z=[0x78,0x01];for(let i=0;i<raw.length;i+=65535){const len=Math.min(65535,raw.length-i);z.push(i+len===raw.length?1:0,len&255,len>>8,~len&255,(~len>>8)&255,...raw.slice(i,i+len));}let a=1,d=0;for(const k of raw){a=(a+k)%65521;d=(d+a)%65521;}z.push(...be((d<<16)|a));const pl=pal.flatMap(s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16)));return Uint8Array.from([137,80,78,71,13,10,26,10,...chunk("IHDR",[...be(w),...be(h),8,3,0,0,0]),...chunk("PLTE",pl),...chunk("tRNS",[0]),...chunk("IDAT",z),...chunk("IEND",[])]);}
function icon(slot){const p=new Uint8Array(32*32);const rect=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&i<32&&j>=0&&j<32)p[j*32+i]=c;};const shape=(x,y,w,h,c)=>{rect(x-1,y-1,w+2,h+2,1);rect(x,y,w,h,c);rect(x,y,w,1,6);};if(slot==="HEAD"){for(let s of [-1,1])for(let i=0;i<3;i++)shape(s<0?5-i:23+i,10-i*3,3,8,7);shape(9,8,14,14,4);rect(12,13,8,10,0);rect(14,8,3,8,6);rect(11,3,10,1,5);rect(9,4,2,2,6);rect(21,4,2,2,6);rect(11,6,10,1,5);}if(slot==="CHEST"){for(let s of [-1,1])for(let i=0;i<4;i++)shape(s<0?7-i*2:22+i*2,9-i,2,15-i,8);shape(10,8,12,17,7);shape(5,9,5,6,4);shape(22,9,5,6,4);rect(10,12,2,2,5);rect(20,12,2,2,5);rect(12,14,2,2,5);rect(18,14,2,2,5);rect(14,16,4,2,5);rect(10,23,12,2,13);}if(slot==="LEGS"){shape(8,7,16,5,13);shape(8,12,7,14,8);shape(17,12,7,14,8);rect(9,11,5,9,7);rect(18,11,5,9,7);rect(9,18,2,5,5);rect(21,18,2,5,5);rect(14,8,4,4,5);}if(slot==="FEET"){for(const x of [6,18]){shape(x,8,8,15,8);shape(x-1,21,10,5,4);rect(x,10,8,2,5);rect(x,21,8,2,7);}}return p;}
const pngs={};for(const [slot,parts] of Object.entries(slots)){const key={HEAD:"head",CHEST:"chest",LEGS:"legs",FEET:"feet"}[slot];const item={HEAD:"helmet",CHEST:"chestplate",LEGS:"leggings",FEET:"boots"}[slot];pngs["textures/models/armor/archer_"+key+".png"]=png(atlas(parts),N,N);pngs["textures/item/archer_"+item+".png"]=png(icon(slot),32,32);}
const num=x=>Number(x).toFixed(3).replace(/0+$/,"").replace(/\.$/,".0")+"F";
const args=a=>a.map(num).join(", ");
const builder=boxes=> "CubeListBuilder.create()"+(boxes??[]).map(o=>`\n                    .texOffs(${o.u}, ${o.v}).addBox(${args([o.x,o.y,o.z,o.w,o.h,o.d])}, new CubeDeformation(${num(o.inflate)}))`).join("");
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
            model.head.getChild("halo").yRot = (entity.tickCount % 240) * ((float)Math.PI / 120.0F);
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
${Object.entries(slots).map(([slot,parts])=>`            case ${slot} -> {\n${Object.entries(baseParts).map(([name,point])=>`                ${(name==="body"&&slot==="CHEST")||(name==="head"&&slot==="HEAD")?"PartDefinition "+name+" = ":""}root.addOrReplaceChild("${name}", ${builder(parts[name])}, PartPose.offset(${args(point)}));`).join("\n")}${slot==="HEAD"?`\n                head.addOrReplaceChild("halo", ${builder(parts.halo)}, PartPose.offset(0.0F, 0.0F, 0.0F));`:""}${slot==="CHEST"?`\n                body.addOrReplaceChild("wing_left", ${builder(parts.wing_left)}, PartPose.offset(2.4F, 2.0F, 4.1F));\n                body.addOrReplaceChild("wing_right", ${builder(parts.wing_right)}, PartPose.offset(-2.4F, 2.0F, 4.1F));`:""}\n            }`).join("\n")}
            default -> throw new IllegalArgumentException("Not a humanoid armor slot: " + slot);
        }
        return new HumanoidModel<>(LayerDefinition.create(mesh, ${S}, ${S}).bakeRoot());
    }
}
`;
return {pngs,java};
};
const {pngs,java}=make();
for(const project of ['forge-1.20.1','neoforge-1.21.1']){for(const [name,data] of Object.entries(pngs)){const file=path.join(project,'src/main/resources/assets/tinyrelics',name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data);}fs.writeFileSync(path.join(project,'src/main/java/dev/tinyrelics/client/ArcherArmorModels.java'),java);}
