"use strict";
(function(){
const el=document.getElementById("ew-load");
const canvas=document.getElementById("ew-3d");
const fill=document.getElementById("ew-fill");
const pct=document.getElementById("ew-pct");
const txt=document.getElementById("ew-txt");
const skip=document.getElementById("ew-skip");
const sndBtn=document.getElementById("ew-snd");
let actx=null,muted=false,didSwoosh=false,didLand=false,didBlast=false;
try{muted=localStorage.getItem("ew-mute")==="1"}catch(e){}
function makeNoise(ctx,dur){
  const n=Math.floor(ctx.sampleRate*dur),buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const s=ctx.createBufferSource();s.buffer=buf;return s;
}
function playWhoosh(){
  if(muted||!actx||actx.state!=="running")return;
  const now=actx.currentTime,src=makeNoise(actx,0.38),flt=actx.createBiquadFilter(),g=actx.createGain();
  flt.type="bandpass";flt.Q.value=2.4;flt.frequency.setValueAtTime(1150,now);flt.frequency.exponentialRampToValueAtTime(180,now+0.36);
  g.gain.setValueAtTime(0.001,now);g.gain.linearRampToValueAtTime(0.24,now+0.07);g.gain.exponentialRampToValueAtTime(0.001,now+0.37);
  src.connect(flt).connect(g).connect(actx.destination);src.start(now);src.stop(now+0.38);
}
function playLand(){
  if(muted||!actx||actx.state!=="running")return;
  const now=actx.currentTime;
  // Heavy bass superhero landing thud
  const sub=actx.createOscillator(),sg=actx.createGain();
  sub.type="sine";sub.frequency.setValueAtTime(155,now);sub.frequency.exponentialRampToValueAtTime(34,now+0.36);
  sg.gain.setValueAtTime(0.6,now);sg.gain.exponentialRampToValueAtTime(0.001,now+0.38);
  sub.connect(sg).connect(actx.destination);sub.start(now);sub.stop(now+0.39);
  // Metallic armor clank
  const cl=actx.createOscillator(),cg=actx.createGain();
  cl.type="triangle";cl.frequency.setValueAtTime(520,now);cl.frequency.exponentialRampToValueAtTime(145,now+0.14);
  cg.gain.setValueAtTime(0.28,now);cg.gain.exponentialRampToValueAtTime(0.001,now+0.15);
  cl.connect(cg).connect(actx.destination);cl.start(now);cl.stop(now+0.16);
  // Impact air burst
  const ns=makeNoise(actx,0.22),nf=actx.createBiquadFilter(),ng=actx.createGain();
  nf.type="lowpass";nf.frequency.setValueAtTime(900,now);nf.frequency.exponentialRampToValueAtTime(140,now+0.21);
  ng.gain.setValueAtTime(0.32,now);ng.gain.exponentialRampToValueAtTime(0.001,now+0.22);
  ns.connect(nf).connect(ng).connect(actx.destination);ns.start(now);ns.stop(now+0.23);
}
function playBlast(){
  if(muted||!actx||actx.state!=="running")return;
  const now=actx.currentTime;
  // Repulsor charge whine -> blast
  const osc=actx.createOscillator(),og=actx.createGain();
  osc.type="sawtooth";osc.frequency.setValueAtTime(320,now);osc.frequency.exponentialRampToValueAtTime(1450,now+0.18);osc.frequency.exponentialRampToValueAtTime(180,now+0.48);
  og.gain.setValueAtTime(0.01,now);og.gain.linearRampToValueAtTime(0.18,now+0.16);og.gain.exponentialRampToValueAtTime(0.001,now+0.5);
  osc.connect(og).connect(actx.destination);osc.start(now);osc.stop(now+0.51);
  // Fire + electric crackle
  const ns=makeNoise(actx,0.58),nf=actx.createBiquadFilter(),ng=actx.createGain();
  nf.type="bandpass";nf.Q.value=1.2;nf.frequency.setValueAtTime(1800,now+0.12);nf.frequency.exponentialRampToValueAtTime(420,now+0.56);
  ng.gain.setValueAtTime(0.001,now);ng.gain.linearRampToValueAtTime(0.28,now+0.18);ng.gain.exponentialRampToValueAtTime(0.001,now+0.58);
  ns.connect(nf).connect(ng).connect(actx.destination);ns.start(now);ns.stop(now+0.59);
}
function updateSndLabel(){
  if(!sndBtn)return;
  if(muted){sndBtn.textContent="🔇 Muted";return}
  sndBtn.textContent=(actx&&actx.state==="running")?"🔊 Sound On":"🔊 Tap Sound";
}
function initAudio(fromGesture){
  if(muted)return;
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  if(!actx){try{actx=new AC()}catch(e){return}}
  if(actx.state==="suspended"&&actx.resume){
    actx.resume().then(()=>{
      updateSndLabel();
      if(fromGesture&&hero&&!didLand){didLand=true;playLand()}
    }).catch(()=>{});
  }
  updateSndLabel();
}
initAudio(false);
if(sndBtn){
  sndBtn.onclick=e=>{
    e.stopPropagation();
    if(!muted&&actx&&actx.state==="suspended"){initAudio(true);return}
    muted=!muted;
    try{localStorage.setItem("ew-mute",muted?"1":"0")}catch(ex){}
    if(!muted)initAudio(true);
    updateSndLabel();
  };
}
const unlock=()=>initAudio(true);
el.addEventListener("pointerdown",unlock,{once:true});
addEventListener("keydown",unlock,{once:true});

if(!el||!canvas||!window.THREE||!THREE.GLTFLoader){if(el){el.classList.add("done");setTimeout(()=>el.remove(),280)}return}

let closed=false,raf=0;
function closeLoader(){
  if(closed)return;closed=true;
  if(fill)fill.style.width="100%";
  if(pct)pct.textContent="100%";
  if(txt)txt.textContent="READY";
  el.classList.add("done");
  setTimeout(()=>{cancelAnimationFrame(raf);try{renderer.dispose()}catch(e){}if(actx&&actx.close)try{actx.close()}catch(e){}el.remove()},320);
}
if(skip)skip.onclick=closeLoader;
const failsafe=setTimeout(closeLoader,9500);

let renderer;
try{
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:"high-performance"});
}catch(e){clearTimeout(failsafe);closeLoader();return}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.35;

const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0x070814,0.08);

const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,0.1,50);
let camBase=new THREE.Vector3(1.18,1.38,4.25);
function resize(){
  const w=innerWidth,h=innerHeight,asp=w/Math.max(1,h);
  camera.aspect=asp;
  if(asp<0.85){camBase.set(0.88,1.48,5.45)}
  else{camBase.set(1.18,1.38,4.25)}
  camera.position.copy(camBase);
  camera.lookAt(0,1.18,0.22);
  camera.updateProjectionMatrix();
  renderer.setSize(w,h,false);
}
resize();
addEventListener("resize",resize,{passive:true});

scene.add(new THREE.HemisphereLight(0xc7d8ff,0x140a2a,1.6));
const key=new THREE.DirectionalLight(0xffffff,2.15);key.position.set(2.6,4.6,4.0);scene.add(key);
const rim=new THREE.DirectionalLight(0x00e5ff,1.55);rim.position.set(-3.2,2.8,-2.2);scene.add(rim);
const redRim=new THREE.DirectionalLight(0xff4500,1.15);redRim.position.set(2.8,1.4,-2.8);scene.add(redRim);

const TARGET=new THREE.Vector3(0,1.32,1.12);
const beamLight=new THREE.PointLight(0x00e5ff,0,10);beamLight.position.copy(TARGET);scene.add(beamLight);
const fireLight=new THREE.PointLight(0xff6b00,0,8);fireLight.position.set(0,1.3,0.4);scene.add(fireLight);
const suitLight=new THREE.PointLight(0xbae6fd,2.1,7);suitLight.position.set(0.6,1.65,0.8);scene.add(suitLight);

const l3Grp=new THREE.Group();l3Grp.position.copy(TARGET);scene.add(l3Grp);
const l3Rings=[];
const l3Mat=new THREE.MeshBasicMaterial({color:0xff5ca8,transparent:true,opacity:0.95,blending:THREE.AdditiveBlending,depthWrite:false});
const l3GlowMat=new THREE.MeshBasicMaterial({color:0xff5ca8,transparent:true,opacity:0.38,blending:THREE.AdditiveBlending,depthWrite:false});
[0,60,-60].forEach(yDeg=>{
  const tilt=new THREE.Group();
  tilt.rotation.order="YXZ";
  tilt.rotation.x=65*Math.PI/180;
  tilt.rotation.y=yDeg*Math.PI/180;
  const spin=new THREE.Group();
  [Math.PI*0.26,Math.PI*1.26].forEach(ang=>{
    const arc=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.014,10,28,Math.PI*0.48),l3Mat);
    arc.rotation.z=ang;
    const aura=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.032,8,28,Math.PI*0.48),l3GlowMat);
    aura.rotation.z=ang;
    spin.add(arc,aura);
  });
  tilt.add(spin);l3Grp.add(tilt);l3Rings.push(spin);
});
const sparkCore=new THREE.Mesh(
  new THREE.OctahedronGeometry(0.09,0),
  new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false})
);
sparkCore.position.copy(TARGET);scene.add(sparkCore);

const flash=new THREE.Mesh(
  new THREE.SphereGeometry(0.28,20,20),
  new THREE.MeshBasicMaterial({color:0xffaa33,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false})
);
flash.position.copy(TARGET);scene.add(flash);

function makeThruster(){
  const g=new THREE.Group();
  const c=new THREE.Mesh(
    new THREE.ConeGeometry(0.075,0.42,10,1,true),
    new THREE.MeshBasicMaterial({color:0xff7722,transparent:true,opacity:0.75,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})
  );
  c.rotation.x=Math.PI;c.position.y=-0.21;
  const inner=new THREE.Mesh(
    new THREE.ConeGeometry(0.04,0.28,8,1,true),
    new THREE.MeshBasicMaterial({color:0x7dd3fc,transparent:true,opacity:0.85,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})
  );
  inner.rotation.x=Math.PI;inner.position.y=-0.14;
  g.add(c,inner);scene.add(g);return g;
}
const thrL=makeThruster(),thrR=makeThruster();

const _v0=new THREE.Vector3(),_v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_q0=new THREE.Quaternion(),_q1=new THREE.Quaternion(),_cw=new THREE.Quaternion();
function aimBone(bone,child,target,amount){
  if(!bone||!child||amount<=0)return;
  bone.updateWorldMatrix(true,false);
  child.updateWorldMatrix(true,false);
  _v0.setFromMatrixPosition(bone.matrixWorld);
  _v1.setFromMatrixPosition(child.matrixWorld);
  const cur=_v1.sub(_v0);
  if(cur.lengthSq()<1e-8)return;
  cur.normalize();
  const want=_v2.copy(target).sub(_v0).normalize();
  _q0.setFromUnitVectors(cur,want);
  _q1.identity();
  if(bone.parent)bone.parent.getWorldQuaternion(_q1);
  const inv=_q1.clone().invert();
  bone.getWorldQuaternion(_cw);
  const targetLocal=inv.multiply(_q0.multiply(_cw));
  bone.quaternion.slerp(targetLocal,amount);
  bone.updateWorldMatrix(true,true);
}

// Build Spark + Lightning + Fire Jet emitter for each hand
function makeHandFX(beamCol){
  // 1. Core beam + fire jet cone
  const grp=new THREE.Group();grp.visible=false;
  const core=new THREE.Mesh(
    new THREE.CylinderGeometry(0.013,0.024,1,8,1,true),
    new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.96,blending:THREE.AdditiveBlending,depthWrite:false})
  );
  core.rotation.x=Math.PI/2;core.position.z=0.5;
  const aura=new THREE.Mesh(
    new THREE.CylinderGeometry(0.042,0.085,1,10,1,true),
    new THREE.MeshBasicMaterial({color:beamCol,transparent:true,opacity:0.46,blending:THREE.AdditiveBlending,depthWrite:false})
  );
  aura.rotation.x=Math.PI/2;aura.position.z=0.5;

  // Fiery jet cone erupting from palm along +Z
  const fireOuter=new THREE.Mesh(
    new THREE.ConeGeometry(0.11,0.55,10,1,true),
    new THREE.MeshBasicMaterial({color:0xff4d00,transparent:true,opacity:0.7,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})
  );
  fireOuter.rotation.x=-Math.PI/2;fireOuter.position.z=0.27;
  const fireInner=new THREE.Mesh(
    new THREE.ConeGeometry(0.06,0.38,8,1,true),
    new THREE.MeshBasicMaterial({color:0xffdd33,transparent:true,opacity:0.9,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})
  );
  fireInner.rotation.x=-Math.PI/2;fireInner.position.z=0.19;
  grp.add(core,aura,fireOuter,fireInner);
  scene.add(grp);

  // 2. Palm flash orb (fiery gold-white + cyan)
  const flare=new THREE.Group();flare.visible=false;
  const orb=new THREE.Mesh(
    new THREE.SphereGeometry(0.06,12,12),
    new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.98,blending:THREE.AdditiveBlending,depthWrite:false})
  );
  const halo=new THREE.Mesh(
    new THREE.SphereGeometry(0.14,12,12),
    new THREE.MeshBasicMaterial({color:0xff7700,transparent:true,opacity:0.65,blending:THREE.AdditiveBlending,depthWrite:false})
  );
  flare.add(orb,halo);
  scene.add(flare);

  // 3. Jagged crackling 3D Lightning bolts (3 bolts per hand)
  const SEG=14;
  const bolts=[];
  [0xffffff,0x00e5ff,0xfde047].forEach(c=>{
    const pos=new Float32Array((SEG+1)*3);
    const geo=new THREE.BufferGeometry();
    geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
    const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color:c,transparent:true,opacity:0.95,blending:THREE.AdditiveBlending}));
    line.frustumCulled=false;line.visible=false;
    scene.add(line);
    bolts.push({line,pos,seg:SEG});
  });

  // 4. Fireballs + Fast flying Sparks
  const embers=[];
  const fGeo=new THREE.SphereGeometry(0.048,7,7);
  for(let i=0;i<10;i++){
    const fCol=i%3===0?0xffee55:i%3===1?0xff6600:0xff2200;
    const m=new THREE.Mesh(fGeo,new THREE.MeshBasicMaterial({color:fCol,transparent:true,opacity:0.88,blending:THREE.AdditiveBlending,depthWrite:false}));
    m.visible=false;scene.add(m);
    embers.push({m,t:i/10,rx:(Math.random()-0.5)*0.18,ry:(Math.random()-0.5)*0.18,spd:1.8+Math.random()*1.4});
  }

  const sparks=[];
  const sGeo=new THREE.SphereGeometry(0.022,6,6);
  for(let i=0;i<14;i++){
    const sCol=i%2===0?0xffd000:0x7dd3fc;
    const m=new THREE.Mesh(sGeo,new THREE.MeshBasicMaterial({color:sCol,transparent:true,opacity:0.95,blending:THREE.AdditiveBlending,depthWrite:false}));
    m.visible=false;scene.add(m);
    sparks.push({m,t:i/14,dx:(Math.random()-0.5)*0.45,dy:(Math.random()-0.5)*0.45,spd:2.4+Math.random()*2.0});
  }

  return {grp,fireOuter,fireInner,flare,bolts,embers,sparks};
}

let hero=null,loadedAt=0;
const loader=new THREE.GLTFLoader();
loader.load("assets/models/ironman.glb",gltf=>{
  if(closed)return;
  const root=gltf.scene;
  const junk=[];
  root.traverse(o=>{
    if(/concrete|sphere/i.test(o.name)){junk.push(o)}
    else if(o.isMesh){o.frustumCulled=false}
  });
  junk.forEach(o=>{if(o.parent)o.parent.remove(o)});

  function boneBounds(){
    root.updateMatrixWorld(true);
    const b=new THREE.Box3(),p=new THREE.Vector3();
    root.traverse(o=>{if(/^DEF-/i.test(o.name)){p.setFromMatrixPosition(o.matrixWorld);b.expandByPoint(p)}});
    return b;
  }
  let box=boneBounds();
  const sz=new THREE.Vector3();box.getSize(sz);
  root.scale.setScalar(2.0/Math.max(0.001,sz.y));
  box=boneBounds();
  const ctr=new THREE.Vector3();box.getCenter(ctr);

  const holder=new THREE.Group();
  root.position.set(-ctr.x,-box.min.y,-ctr.z);
  holder.add(root);
  holder.position.set(0,0.95,-0.65);
  holder.lookAt(TARGET.x,0.95,TARGET.z);
  scene.add(holder);

  const chest=root.getObjectByName("DEF-spine.003_017");
  const spine=root.getObjectByName("DEF-spine.001_015");
  const rU=root.getObjectByName("DEF-upper_arm.R_0225"),rF=root.getObjectByName("DEF-forearm.R_0227"),rH=root.getObjectByName("DEF-hand.R_0229"),rE=root.getObjectByName("DEF-hand.R_end_0471");
  const lU=root.getObjectByName("DEF-upper_arm.L_0130"),lF=root.getObjectByName("DEF-forearm.L_0132"),lH=root.getObjectByName("DEF-hand.L_0134"),lE=root.getObjectByName("DEF-hand.L_end_0414");
  const fL=root.getObjectByName("DEF-foot.L_0288"),fR=root.getObjectByName("DEF-foot.R_0304");

  hero={
    holder,chest,spine,fL,fR,
    chestRest:chest?chest.quaternion.clone():null,
    spineRest:spine?spine.quaternion.clone():null,
    r:{u:rU,f:rF,h:rH,e:rE,uRest:rU?rU.quaternion.clone():null,fRest:rF?rF.quaternion.clone():null,fx:makeHandFX(0x00e5ff),off:0.20},
    l:{u:lU,f:lF,h:lH,e:lE,uRest:lU?lU.quaternion.clone():null,fRest:lF?lF.quaternion.clone():null,fx:makeHandFX(0x38bdf8),off:-0.20}
  };
  loadedAt=performance.now();
  if(fill)fill.style.width="35%";
  if(pct)pct.textContent="35%";
  if(txt)txt.textContent="IRON MAN INCOMING…";
},xhr=>{
  if(xhr&&xhr.total&&!loadedAt){
    const p=Math.min(34,Math.round((xhr.loaded/xhr.total)*34));
    if(fill)fill.style.width=p+"%";
    if(pct)pct.textContent=p+"%";
  }
},()=>{clearTimeout(failsafe);closeLoader()});

let prev=performance.now(),lastBolt=0;
const _pA=new THREE.Vector3(),_pB=new THREE.Vector3(),_aim=new THREE.Vector3(),_fp=new THREE.Vector3(),_end=new THREE.Vector3(),_pt=new THREE.Vector3();
function animate(now){
  if(closed)return;
  raf=requestAnimationFrame(animate);
  const dt=Math.min(0.05,(now-prev)/1000);prev=now;
  l3Rings.forEach((r,i)=>r.rotation.z+=dt*(5.24+(hero?2.5:0))*(i%2===0?1:1.05));

  if(hero){
    const t=now-loadedAt;
    if(!didSwoosh){didSwoosh=true;playWhoosh()}
    if(!didLand&&t>=330){didLand=true;playLand()}
    if(!didBlast&&t>=420){didBlast=true;playBlast()}
    const land=Math.min(1,t/380);
    const landEase=1-Math.pow(1-land,3);
    const raise=Math.min(1,Math.max(0,(t-160)/360));
    const raiseEase=1-Math.pow(1-raise,3);
    const charge=Math.min(1,Math.max(0,(t-300)/180));
    const shoot=Math.min(1,Math.max(0,(t-420)/240));
    const shootEase=1-Math.pow(1-shoot,2.2);

    hero.holder.position.y=0.22+(1-landEase)*0.73+Math.sin(now*0.006)*0.025;

    const thrScale=(1-landEase*0.45)*(0.85+0.25*Math.sin(now*0.05));
    [[hero.fL,thrL],[hero.fR,thrR]].forEach(([fb,th])=>{
      if(!fb){th.visible=false;return}
      fb.updateWorldMatrix(true,false);
      _fp.setFromMatrixPosition(fb.matrixWorld);
      th.visible=true;th.position.copy(_fp);th.scale.setScalar(Math.max(0.3,thrScale));
    });

    if(hero.spine&&hero.spineRest){
      hero.spine.quaternion.copy(hero.spineRest);
      hero.spine.rotateX((1-landEase)*0.20-shootEase*0.07);
    }
    if(hero.chest&&hero.chestRest){
      hero.chest.quaternion.copy(hero.chestRest);
      hero.chest.rotateX(-shootEase*0.06+Math.sin(now*0.007)*0.015);
    }

    const camP=Math.min(1,t/2000);
    camera.position.set(camBase.x-camP*0.15,camBase.y-camP*0.03,camBase.z-camP*0.22);
    camera.lookAt(0,1.18,0.22);

    const updateBolts=(now-lastBolt)>38;
    if(updateBolts)lastBolt=now;

    [hero.r,hero.l].forEach(arm=>{
      if(arm.u&&arm.uRest)arm.u.quaternion.copy(arm.uRest);
      if(arm.f&&arm.fRest)arm.f.quaternion.copy(arm.fRest);
      if(raiseEase>0){
        _aim.set(TARGET.x+arm.off,TARGET.y+0.06,TARGET.z);
        if(arm.u&&arm.f)aimBone(arm.u,arm.f,_aim,0.88*raiseEase);
        if(arm.f&&arm.h)aimBone(arm.f,arm.h,TARGET,0.96*raiseEase);
      }
      if(charge>0.01&&arm.h){
        arm.h.updateWorldMatrix(true,false);
        _pA.setFromMatrixPosition(arm.h.matrixWorld);
        if(arm.e){
          arm.e.updateWorldMatrix(true,false);
          _pB.setFromMatrixPosition(arm.e.matrixWorld);
          _pA.lerp(_pB,0.42);
        }
        arm.fx.flare.visible=true;
        arm.fx.flare.position.copy(_pA);
        arm.fx.flare.scale.setScalar(charge*(0.9+0.3*Math.sin(now*0.045)));

        if(shootEase>0.01){
          const dist=_pA.distanceTo(TARGET);
          _end.lerpVectors(_pA,TARGET,shootEase);

          arm.fx.grp.visible=true;
          arm.fx.grp.position.copy(_pA);
          arm.fx.grp.lookAt(TARGET);
          arm.fx.grp.scale.set(1,1,Math.max(0.01,dist*shootEase));

          const flick=0.82+0.32*Math.sin(now*0.065);
          arm.fx.fireOuter.scale.set(flick,1,flick);
          arm.fx.fireInner.scale.set(1.15-flick*0.2,1,1.1);

          // Crackling 3D lightning bolts from hand -> target
          arm.fx.bolts.forEach((b,bi)=>{
            b.line.visible=true;
            if(updateBolts){
              const arr=b.pos,n=b.seg;
              for(let i=0;i<=n;i++){
                const k=i/n;
                _pt.lerpVectors(_pA,_end,k);
                const amp=(i===0||i===n)?0:(0.14*(1-Math.abs(k-0.5)*0.6)+(bi===2?0.06:0));
                arr[i*3]=_pt.x+(Math.random()-0.5)*amp;
                arr[i*3+1]=_pt.y+(Math.random()-0.5)*amp;
                arr[i*3+2]=_pt.z+(Math.random()-0.5)*amp;
              }
              b.line.geometry.attributes.position.needsUpdate=true;
            }
          });

          // Fireballs streaming out of hand
          arm.fx.embers.forEach(em=>{
            em.m.visible=true;
            em.t=(em.t+dt*em.spd)%1;
            const pr=em.t*shootEase;
            em.m.position.lerpVectors(_pA,_end,pr);
            em.m.position.x+=em.rx*pr*1.5;
            em.m.position.y+=em.ry*pr*1.5+pr*0.08;
            em.m.scale.setScalar((1-pr*0.7)*(0.8+0.4*Math.sin(now*0.03+em.t*6)));
          });

          // Fast flying sparks
          arm.fx.sparks.forEach(sp=>{
            sp.m.visible=true;
            sp.t=(sp.t+dt*sp.spd)%1;
            const pr=sp.t;
            sp.m.position.lerpVectors(_pA,_end,pr*shootEase);
            sp.m.position.x+=sp.dx*pr;
            sp.m.position.y+=sp.dy*pr;
            sp.m.lookAt(TARGET);
            sp.m.scale.setScalar(1-pr*0.6);
          });
        }
      }
    });

    beamLight.intensity=shootEase*(4.2+Math.random()*1.8);
    fireLight.intensity=shootEase*(3.0+Math.sin(now*0.05)*0.9);
    l3Grp.scale.setScalar(0.85+shootEase*0.35+Math.sin(now*0.03)*0.05);
    sparkCore.rotation.y+=dt*6;sparkCore.rotation.x+=dt*4;
    sparkCore.material.opacity=0.25+shootEase*0.75;
    sparkCore.scale.setScalar(0.5+shootEase*1.3+Math.sin(now*0.04)*0.2);

    const p=Math.min(100,35+Math.round((t/2080)*65));
    if(fill)fill.style.width=p+"%";
    if(pct)pct.textContent=p+"%";
    if(t>380&&t<1620&&txt)txt.textContent="UNLEASHING SPARK, LIGHTNING & FIRE…";
    if(t>=1620){
      const bp=Math.min(1,(t-1620)/460);
      flash.scale.setScalar(1+bp*14);
      flash.material.opacity=Math.sin(bp*Math.PI)*0.9;
      if(txt)txt.textContent="POWER CHARGED • READY!";
    }
    if(t>=2100){
      clearTimeout(failsafe);
      closeLoader();
      return;
    }
  }
  renderer.render(scene,camera);
}
raf=requestAnimationFrame(animate);
})();
