import * as THREE from "three";

export function createAtmosphere(mount:HTMLDivElement,onError:()=>void) {
 const scene=new THREE.Scene();
 const roomColor=new THREE.Color("#111810");
 scene.background=roomColor;scene.fog=new THREE.FogExp2(roomColor,.041);
 const camera=new THREE.PerspectiveCamera(53,1,.1,65);
 const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:"low-power"});
 renderer.setPixelRatio(Math.min(1.15,window.devicePixelRatio||1));
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 renderer.domElement.setAttribute("aria-hidden","true");mount.appendChild(renderer.domElement);
 const material=(color:string,metalness=.12)=>new THREE.MeshStandardMaterial({color,metalness,roughness:.82});
 const concrete=material("#2e3828"),steel=material("#383d32",.48),panel=material("#242d22",.26);
 const emissive=new THREE.MeshBasicMaterial({color:"#7caf83",transparent:true,opacity:.76});
 const amber=new THREE.MeshBasicMaterial({color:"#b9a16a",transparent:true,opacity:.62});
 const box=(w:number,h:number,d:number,mat:THREE.Material,x:number,y:number,z:number)=>{
   const object=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);object.position.set(x,y,z);scene.add(object);return object;
 };
 // A hand-built underground workshop: corridor ribs, heavy paneling and floor lanes.
 box(23,.24,54,concrete,0,-.14,-15);
 box(.28,6.4,54,panel,-10.5,3.2,-15);box(.28,6.4,54,panel,10.5,3.2,-15);
 box(23,.24,54,concrete,0,6.4,-15);
 box(23,6.4,.28,panel,0,3.2,-40.5);
 for(let z=8;z>-39;z-=8){
  for(const x of [-9.8,9.8]){
   box(.7,6.4,.85,steel,x,3.1,z);
   box(.11,3.75,.12,emissive,x*.954,3.7,z+.5);
   box(.85,.26,2.0,steel,x,.16,z);
  }
  box(20,.45,.8,steel,0,6.1,z);
  box(3.7,.045,.15,amber,0,5.82,z);
  for(const x of [-4.5,4.5])box(.045,.01,7.75,emissive,x,.02,z-3.9);
 }
 const grid=new THREE.GridHelper(90,60,"#839969","#4e694e");
 grid.position.set(0,.018,-17);
 const gridMaterial=grid.material as THREE.Material;gridMaterial.transparent=true;gridMaterial.opacity=.22;scene.add(grid);
 // Far door / signal panel. A softly rotating half-ring gives a tactical-map feel.
 const ringRoot=new THREE.Group();ringRoot.position.set(1.2,3.5,-38.4);scene.add(ringRoot);
 const ringMat=new THREE.LineBasicMaterial({color:"#9acb96",transparent:true,opacity:.64});
 const ringGeo=new THREE.BufferGeometry().setFromPoints(Array.from({length:65},(_,i)=>{const a=i/64*Math.PI*1.56;return new THREE.Vector3(Math.cos(a)*3.2,Math.sin(a)*3.2,0)}));
 const ring=new THREE.Line(ringGeo,ringMat);ringRoot.add(ring);
 const ring2=new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({length:65},(_,i)=>{const a=i/64*Math.PI*2;return new THREE.Vector3(Math.cos(a)*2.4,Math.sin(a)*2.4,0)})),new THREE.LineBasicMaterial({color:"#8acb95",transparent:true,opacity:.2}));ringRoot.add(ring2);
 const sweepMat=new THREE.MeshBasicMaterial({color:"#a4dfa6",transparent:true,opacity:.8});
 const sweep1=box(8.8,.04,.14,sweepMat,0,.05,5);
 const ambient=new THREE.HemisphereLight("#b3c59e","#171b14",2.3);scene.add(ambient);
 const main=new THREE.DirectionalLight("#a7c98f",2.0);main.position.set(-7,7,12);scene.add(main);
 const greenLight=new THREE.PointLight("#75bf7c",45,36,2);greenLight.position.set(5,4,-8);scene.add(greenLight);
 const warm=new THREE.PointLight("#b0935f",28,24,2);warm.position.set(-6,3,3);scene.add(warm);
 // Depth-aware drifting dust, using a soft radial sprite instead of square points.
 let seed=381;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296};
 const textureCanvas=document.createElement("canvas");textureCanvas.width=textureCanvas.height=32;
 const ctx=textureCanvas.getContext("2d")!;const gradient=ctx.createRadialGradient(16,16,0,16,16,16);gradient.addColorStop(0,"#ffffff");gradient.addColorStop(.22,"#ffffffbb");gradient.addColorStop(1,"#ffffff00");ctx.fillStyle=gradient;ctx.fillRect(0,0,32,32);
 const dustTexture=new THREE.CanvasTexture(textureCanvas);
 const count=200,origins=new Float32Array(count*3),positions=new Float32Array(count*3),phases=new Float32Array(count);
 for(let i=0;i<count;i++){origins[i*3]=(rnd()-.5)*22;origins[i*3+1]=rnd()*6.2;origins[i*3+2]=10-rnd()*48;phases[i]=rnd()*Math.PI*2}positions.set(origins);
 const dustGeo=new THREE.BufferGeometry();const attribute=new THREE.BufferAttribute(positions,3);attribute.setUsage(THREE.DynamicDrawUsage);dustGeo.setAttribute("position",attribute);
 const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:"#c9d6a3",map:dustTexture,size:.17,opacity:.82,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(dust);
 let px=0,py=0,cx=0,cy=0,frame=0,stopped=false,paused=false,visible=true,last=0,elapsed=0;
 function size(){const width=mount.clientWidth,height=mount.clientHeight;if(!width||!height)return;camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height,false)}
 const ro=new ResizeObserver(size);ro.observe(mount);size();
 const parent=mount.closest(".proto-hero")||mount;
 const pointer=(event:Event)=>{const e=event as PointerEvent;if(e.pointerType==="touch")return;const r=parent.getBoundingClientRect();px=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));py=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1))};
 const leave=()=>{px=0;py=0};parent.addEventListener("pointermove",pointer);parent.addEventListener("pointerleave",leave);
 const draw=(time:number)=>{
  frame=0;if(stopped||paused||!visible||document.hidden)return;
  frame=requestAnimationFrame(draw);if(last&&time-last<30)return;
  elapsed+=last?Math.min((time-last)/1000,.08):0;last=time;
  cx+=(px-cx)*.04;cy+=(py-cy)*.04;
  camera.position.set(-2.4+Math.sin(elapsed*.28)*.70+cx*.45,3.0+cy*.21+Math.cos(elapsed*.35)*.14,10.3+Math.cos(elapsed*.12)*.25);
  camera.lookAt(1.2+cx*.32+Math.sin(elapsed*.22)*.38,2.9+cy*.14,-17);
  greenLight.position.z=-12+4*Math.sin(elapsed*.3);greenLight.intensity=46+9*Math.sin(elapsed*.55);
  ring.rotation.z=elapsed*.17;ringMat.opacity=.5+.14*Math.sin(elapsed*.9);
  sweep1.position.z=10-(elapsed*2.8)%51;
  sweepMat.opacity=.18+.32*Math.max(0,Math.sin(elapsed*.55));
  for(let i=0;i<count;i++){const o=i*3,p=phases[i];positions[o]=origins[o]+Math.sin(elapsed*.38+p)*.66;positions[o+1]=origins[o+1]+Math.cos(elapsed*.42+p)*.42;positions[o+2]=origins[o+2]+Math.sin(elapsed*.24+p)*.9}attribute.needsUpdate=true;
  try{renderer.render(scene,camera)}catch{onError()}
 };
 const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;last=0};
 const start=()=>{if(!frame&&!stopped&&!paused&&visible&&!document.hidden){last=0;frame=requestAnimationFrame(draw)}};
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)start();else stop()},{threshold:0.01});io.observe(parent);
 const visibility=()=>document.hidden?stop():start();document.addEventListener("visibilitychange",visibility);
 const lost=(event:Event)=>{event.preventDefault();stop();onError()};renderer.domElement.addEventListener("webglcontextlost",lost);
 start();
 return {setPaused(value:boolean){paused=value;if(value)stop();else start()},dispose(){stopped=true;stop();ro.disconnect();io.disconnect();parent.removeEventListener("pointermove",pointer);parent.removeEventListener("pointerleave",leave);document.removeEventListener("visibilitychange",visibility);renderer.domElement.removeEventListener("webglcontextlost",lost);const geometries=new Set<THREE.BufferGeometry>();const materials=new Set<THREE.Material>();scene.traverse(node=>{if(node instanceof THREE.Mesh||node instanceof THREE.Line||node instanceof THREE.Points){geometries.add(node.geometry);const mats=Array.isArray(node.material)?node.material:[node.material];mats.forEach(m=>materials.add(m))}});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());dustTexture.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}};
}
