import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Callbacks = { onReady: () => void; onFallback: () => void; getWide: () => boolean; getView?: () => "focus"|"monitor"|"station"; background?: boolean; pointerTarget?: HTMLElement; getPaused?: () => boolean; getScroll?: () => number };

export function makeCrtScene(stage: HTMLDivElement, mount: HTMLDivElement, screen: HTMLDivElement, callbacks: Callbacks) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#111510");
  scene.fog = new THREE.FogExp2("#111510", .055);
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 60);
  camera.position.set(0, 2.72, 10.15);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, callbacks.background ? 1 : 1.35));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  mount.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const textures: THREE.Texture[] = [];
  function texture(size: number, draw: (ctx: CanvasRenderingContext2D) => void) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    draw(ctx);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    textures.push(tex);
    return tex;
  }
  let seed = 173;
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
  const grain = texture(256, ctx => {
    ctx.fillStyle = "#d0ccc0"; ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 13000; i++) {
      const shade = (135 + random() * 100) | 0;
      ctx.fillStyle = "rgba(" + shade + "," + shade + "," + shade + ",.35)";
      ctx.fillRect(random() * 256, random() * 256, 1 + random() * 2, 1);
    }
    ctx.strokeStyle = "rgba(94,89,72,.28)";
    for (let i = 0; i < 65; i++) {
      const x = random() * 256, y = random() * 256; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + random() * 14, y + random() * 2); ctx.stroke();
    }
  });
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  grain.repeat.set(3, 2);
  const mat = (color: string, roughness = .72, metalness = .15, map?: THREE.Texture) => new THREE.MeshStandardMaterial({ color, roughness, metalness, map });
  const casing = mat("#aaab88", .84, .13, grain);
  const trim = mat("#777960", .8, .18, grain);
  const dark = mat("#242a25", .76, .18);
  const black = mat("#101614", .73, .08);
  const screwMat = mat("#9a9d88", .36, .75);
  const deskMat = mat("#473b2d", .88, .03, grain);
  const steel = mat("#3f463d", .76, .47, grain);
  const amber = new THREE.MeshStandardMaterial({ color:"#b4ad74", emissive:"#ad902e", emissiveIntensity: .65, roughness:.5 });
  const green = new THREE.MeshStandardMaterial({ color:"#80ffad", emissive:"#6bff99", emissiveIntensity:2.2, roughness:.42 });
  const glass = new THREE.MeshStandardMaterial({ color:"#062016", emissive:"#1b5c34", emissiveIntensity:.8, roughness:.33, metalness:.15 });

  function box(w:number,h:number,d:number,m:THREE.Material,x:number,y:number,z:number,r=.06, parent:THREE.Object3D=scene) {
    const g = r ? new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/3,h/3,d/3)) : new THREE.BoxGeometry(w,h,d);
    const mesh=new THREE.Mesh(g,m); mesh.position.set(x,y,z); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh;
  }
  function cyl(radius:number, length:number, m:THREE.Material, x:number,y:number,z:number, parent:THREE.Object3D=scene) {
    const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,length,14),m); mesh.position.set(x,y,z); mesh.rotation.x=Math.PI/2; mesh.castShadow=true; parent.add(mesh); return mesh;
  }
  function label(text:string,sub:string,w:number,h:number,x:number,y:number,z:number,color="#d6d6ba") {
    const canvas=document.createElement("canvas"); canvas.width=512;canvas.height=160;
    const ctx=canvas.getContext("2d")!;ctx.clearRect(0,0,512,160);
    ctx.fillStyle=color;ctx.font="bold 56px monospace";ctx.textAlign="left";ctx.fillText(text,10,70);ctx.font="27px monospace";ctx.fillText(sub,10,126);
    const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;textures.push(t);
    const m=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});
    const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.position.set(x,y,z);scene.add(p);return p;
  }

  // The hand-built Field Station enclosure; nothing is copied from an existing game or site.
  box(7.38,4.38,1.9,casing,0,2.65,-.05,.19);
  box(7.08,4.10,.38,trim,0,2.65,.89,.15);
  box(6.15,3.45,.24,dark,-.30,2.80,1.08,.16);
  box(5.84,3.20,.12,black,-.30,2.80,1.205,.12);
  box(5.62,3.04,.04,glass,-.30,2.80,1.285,.08);
  // Rear shell, seam and side-panel grille
  box(6.72,3.90,1.05,trim,.02,2.65,-1.03,.22);
  for (let i=0;i<12;i++) box(.045,1.06,.035,dark,3.04+i*.041,3.34,1.1,.014);
  for (let i=0;i<8;i++) box(.30,.035,.045,black,3.03,2.00+i*.075,1.11,.012);
  for (const x of [-3.31,3.31]) for (const y of [.75,4.57]) {
    cyl(.065,.034,screwMat,x,y,1.113);
    box(.09,.017,.011,black,x,y,1.138,.002);
  }
  // Controls, amber and green LEDs, branded identity plate.
  cyl(.19,.15,black,3.06,1.58,1.16);
  cyl(.14,.03,trim,3.06,1.58,1.26);
  box(.018,.11,.018,amber,3.06,1.65,1.285,.004);
  cyl(.055,.035,green,2.83,1.10,1.138);
  cyl(.035,.03,amber,3.04,1.10,1.139);
  label("ALVINDIE", "FIELD STATION / CRT-01", 1.8,.56,-2.41,.92,1.10,"#2b332b");
  label("POWER","■  SIGNAL",.67,.23,2.98,.96,1.13,"#272f26");
  // Chassis brackets, support stand, wide base, desk.
  box(1.55,.45,.70,steel,0,.34,-.33,.08);
  box(3.25,.18,1.95,dark,0,.14,.02,.08);
  box(13,.34,5.6,deskMat,0,-.13,.95,.09);
  box(13,.18,.18,steel,0,-.23,3.72,.035);
  // Keyboard plate and individual keys (lower visual clutter, original lab keys).
  const kb = new THREE.Group(); kb.position.set(-.15,.20,2.48); kb.rotation.x=-.14; scene.add(kb);
  box(5.55,.19,1.32,trim,0,0,0,.07,kb);
  const keyMaterial=mat("#b3b49b",.82,.08,grain), keyDark=mat("#5d6653",.82,.08);
  for(let row=0;row<4;row++)for(let col=0;col<16;col++){
    const x=(col-7.5)*.31,z=(row-1.5)*.254;
    box(.268,.15,.212,(row===0||col>13)?keyDark:keyMaterial,x,.16,z,.024,kb);
  }
  box(2.03,.13,.22,keyMaterial,-.35,.15,.56,.02,kb);
  // Side notebook, radio and lamp, shelves/cables in the dim workshop.
  box(1.48,.12,1.06,mat("#645a44",.95,.05),-4.57,.13,1.64,.03);
  box(1.34,.05,.91,mat("#b0a986",.94,.02),-4.57,.21,1.64,.02);
  box(1.05,.85,.65,steel,4.42,.49,.25,.04);
  box(.72,.34,.05,black,4.42,.63,.59,.015);
  for(let i=0;i<6;i++)box(.055,.20,.025,amber,4.15+i*.11,.63,.623,.005);
  box(.52,.09,.05,black,4.42,.30,.59,.01);
  cyl(.11,.09,dark,4.73,.30,.61);
  const wall=mat("#252d27",.95,.14,grain);
  box(17,10,.24,wall,0,4.7,-4.10,.02);
  for(let i=-3;i<4;i++) {
    box(.08,9,.14,steel,i*2.75,4.6,-3.91,.02);
    box(2.5,.09,.12,dark,i*2.75,4.96,-3.90,.015);
  }
  box(4.3,.17,.84,steel,4.1,4.9,-3.42,.035);
  for(let i=0;i<4;i++){
    const mm=mat(["#514b3a","#343b32","#646146","#42453b"][i],.91,.1,grain);
    box(.65,.56+(i%2)*.30,.46,mm,2.85+i*.70,5.28+(i%2)*.12,-3.41,.035);
  }
  const cable = new THREE.CatmullRomCurve3([new THREE.Vector3(-2.6,.04,-.8),new THREE.Vector3(-4.05,.06,-.8),new THREE.Vector3(-4.85,.08,-1.5),new THREE.Vector3(-4.7,1.0,-3.8),new THREE.Vector3(-4.7,4.7,-3.8)]);
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(cable,40,.055,7,false),black));
  for(let i=0;i<3;i++)box(.16,.09,.18,steel,-4.7,1.6+i*1.02,-3.75,.025);
  const lampLight= new THREE.PointLight("#ffd38c",26,10,2);
  lampLight.position.set(-4.6,4.78,.65);scene.add(lampLight);
  box(1.2,.18,.48,amber,-4.6,5.15,.65,.04);
  box(1.35,.25,.60,dark,-4.6,5.34,.65,.04);
  box(.08,1.6,.08,steel,-5.2,4.68,.32,.02);
  const hemi=new THREE.HemisphereLight("#bdc2a5","#21251c",1.05);scene.add(hemi);
  const key=new THREE.DirectionalLight("#ffe1aa",2.4); key.position.set(-4.8,7.5,8.0);key.castShadow=true;
  key.shadow.mapSize.set(callbacks.background?512:1024,callbacks.background?512:1024);key.shadow.camera.left=-8;key.shadow.camera.right=8;key.shadow.camera.top=8;key.shadow.camera.bottom=-4;key.shadow.bias=-.0005;scene.add(key);
  const fill=new THREE.PointLight("#a2d6b2",14,13,2);fill.position.set(4.8,4.5,5.2);scene.add(fill);
  const crtLight=new THREE.PointLight("#73f0a4",5.5,5,2);crtLight.position.set(-.3,2.8,2.15);scene.add(crtLight);
  if(callbacks.background){
    const display=texture(512,ctx=>{
      ctx.fillStyle="#0b2114";ctx.fillRect(0,0,512,512);
      const glow=ctx.createRadialGradient(256,230,20,256,230,290);glow.addColorStop(0,"#16442a");glow.addColorStop(1,"#07190e");ctx.fillStyle=glow;ctx.fillRect(0,0,512,512);
      ctx.strokeStyle="#9cd9a660";ctx.lineWidth=2;ctx.strokeRect(12,16,488,480);ctx.beginPath();ctx.moveTo(26,96);ctx.lineTo(486,96);ctx.stroke();
      ctx.fillStyle="#b5e5b8";ctx.font="bold 37px monospace";ctx.fillText("ALVINDIE_OS",28,70);
      ctx.font="21px monospace";ctx.fillText("FIELD STATION // CRT-01",28,137);ctx.fillText("> SIGNAL READY",28,185);ctx.fillText("> LOCAL ARCHIVE",28,224);ctx.fillText("> SYSTEM ONLINE",28,263);
      ctx.strokeStyle="#81be8d";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(28,363);for(let x=29;x<480;x+=3){ctx.lineTo(x,363+Math.sin(x*.045)*Math.sin(x*.11)*24)}ctx.stroke();
      ctx.font="20px monospace";ctx.fillText("visitor@alvindie:~$ _",28,458);
      ctx.fillStyle="#00000026";for(let y=0;y<512;y+=4)ctx.fillRect(0,y,512,1);
    });display.wrapS=display.wrapT=THREE.ClampToEdgeWrapping;display.repeat.set(1,1);
    const screenGraphic=new THREE.Mesh(new THREE.PlaneGeometry(5.49,2.92),new THREE.MeshBasicMaterial({map:display}));screenGraphic.position.set(-.3,2.8,1.31);scene.add(screenGraphic);
    renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  }
  // Ambient motes, not UI-blocking. No strobe and a reduced-motion fallback.
  const positions=new Float32Array(70*3);
  for(let i=0;i<70;i++){positions[i*3]=(random()-.5)*12;positions[i*3+1]=random()*6;positions[i*3+2]=random()*2-2}
  const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(positions,3));
  const motes=new THREE.Points(geo,new THREE.PointsMaterial({color:"#c6d0a4",size:.023,transparent:true,opacity:.36,depthWrite:false}));
  scene.add(motes);
  const pointer=new THREE.Vector2(), current=new THREE.Vector2();
  const pointerTarget=callbacks.pointerTarget??stage;
  let elapsed=0;
  let visible=true,raf=0,last=0,disposed=false,baseZ=10.15,focusZ=7.6,ready=false;
  function fitScreen(){
    if(callbacks.background)return;
    // Front-facing perspective camera keeps the projected rectangle axis-aligned.
    const leftTop=new THREE.Vector3(-.3-5.62/2,2.8+3.04/2,1.31).project(camera);
    const rightBottom=new THREE.Vector3(-.3+5.62/2,2.8-3.04/2,1.31).project(camera);
    const w=stage.clientWidth,h=stage.clientHeight;
    screen.style.left=((leftTop.x+1)*.5*w)+"px"; screen.style.top=((1-leftTop.y)*.5*h)+"px";
    screen.style.width=((rightBottom.x-leftTop.x)*.5*w)+"px"; screen.style.height=((leftTop.y-rightBottom.y)*.5*h)+"px";
  }
  function resize(){
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    const tan=Math.tan(THREE.MathUtils.degToRad(34/2));
    baseZ=Math.max(9.05, 1.31+7.8/(2*tan*camera.aspect));
    focusZ=1.31+Math.max(5.62/(2*tan*camera.aspect*.91),3.04/(2*tan*.855));
    camera.position.z=callbacks.background?Math.max(15.4,baseZ+4):baseZ;if(callbacks.background){camera.position.x=-2.85;camera.position.y=2.58;}else if(callbacks.getView?.()==="focus"){camera.position.set(-.3,2.8,focusZ);}camera.updateProjectionMatrix();camera.updateMatrixWorld();fitScreen();
  }
  function onPointer(e:PointerEvent){const r=stage.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)}
  function onLeave(){pointer.set(0,0)}
  function lost(e:Event){e.preventDefault();cancelAnimationFrame(raf);callbacks.onFallback()}
  renderer.domElement.addEventListener("webglcontextlost",lost);
  pointerTarget.addEventListener("pointermove",onPointer,{passive:true});pointerTarget.addEventListener("pointerleave",onLeave);
  const obs=new ResizeObserver(resize);obs.observe(stage);
  const io=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true});io.observe(stage);
  resize();
  function render(t:number){
    if(disposed)return;
    raf=requestAnimationFrame(render);
    if(!visible || document.hidden || (ready&&callbacks.getPaused?.()) || t-last<30){if(callbacks.background&&callbacks.getPaused?.())last=t;return;}
    const step=1-Math.exp(-Math.min(.25,(t-last)*.001)*5.5);
    elapsed+=Math.min(.08,(t-last)*.001);last=t;
    current.lerp(pointer,step);
    const scroll=callbacks.getScroll?.()??0;
    const focus=callbacks.getView?.()==="focus";
    const targetX=callbacks.background?-2.85+current.x*.65+Math.sin(elapsed*.26)*.22+scroll*.85:focus?-.3+current.x*.06:current.x*.22;
    camera.position.x=callbacks.getView?THREE.MathUtils.lerp(camera.position.x,targetX,step):targetX;
    const targetY=callbacks.background?2.58-current.y*.25+.12*Math.sin(elapsed*.33):focus?2.8-current.y*.045:(callbacks.getWide()?2.35:2.72)-current.y*.15;
    const targetZ=callbacks.background?Math.max(15.4,baseZ+4)+scroll*.6:focus?focusZ:callbacks.getWide()?Math.max(baseZ+3.4,12.75):baseZ;
    camera.position.y=THREE.MathUtils.lerp(camera.position.y,targetY,step);
    camera.position.z=THREE.MathUtils.lerp(camera.position.z,targetZ,step);
    camera.updateMatrixWorld();
    motes.position.y=callbacks.background?Math.sin(elapsed*.5)*.22:Math.sin(t*.00036)*.17;
    crtLight.intensity=callbacks.background?5.8+Math.sin(elapsed*.95)*.48:5.4+Math.sin(t*.0016)*.12;
    fitScreen();renderer.render(scene,camera);
    if(!ready){ready=true;callbacks.onReady()}
  }
  raf=requestAnimationFrame(render);
  return ()=>{
    disposed=true;cancelAnimationFrame(raf);obs.disconnect();io.disconnect();pointerTarget.removeEventListener("pointermove",onPointer);pointerTarget.removeEventListener("pointerleave",onLeave);renderer.domElement.removeEventListener("webglcontextlost",lost);
    scene.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.Points){o.geometry.dispose();const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>m.dispose())}});
    textures.forEach(t=>t.dispose());
    renderer.dispose();renderer.domElement.remove();screen.style.removeProperty("left");screen.style.removeProperty("top");screen.style.removeProperty("width");screen.style.removeProperty("height");
  };
}
