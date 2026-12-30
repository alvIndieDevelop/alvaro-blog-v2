"use client";
import { useEffect,useRef,useState } from "react";
import { ArrowLeft, Monitor, Focus, Maximize2, Minimize2 } from "lucide-react";
import Desktop from "../os/Desktop";
import type {OsData,OsAppId} from "../os/content-types";
export default function CrtDesktop({base,data,initialApp="welcome",initialSelected,routePath="",forceFlat=false}:{base:string;data:OsData;initialApp?:OsAppId;initialSelected?:string;routePath?:string;forceFlat?:boolean}){
 const es=data.locale==="es";const T=(a:string,b:string)=>es?a:b;
 const stage=useRef<HTMLDivElement>(null),mount=useRef<HTMLDivElement>(null),screen=useRef<HTMLDivElement>(null);
 const [engine,setEngine]=useState<"flat"|"webgl">("flat");
 const [three,setThree]=useState(!forceFlat),[view,setView]=useState<"focus"|"monitor"|"station">("focus"),[supported,setSupported]=useState(false);
 const viewRef=useRef<"focus"|"monitor"|"station">("focus");
 useEffect(()=>{
  const mq=window.matchMedia("(min-width: 960px) and (prefers-reduced-motion: no-preference)");
  let dispose:(()=>void)|undefined,cancel=false,revision=0;
  const setup=async()=>{
   const id=++revision;dispose?.();dispose=undefined;setEngine("flat");setSupported(mq.matches);
   if(!three||!mq.matches||!stage.current||!mount.current||!screen.current)return;
   try{
    const crt=await import("@/components/terminal/crt-scene");
    if(cancel||id!==revision||!stage.current||!mount.current||!screen.current)return;
    dispose=crt.makeCrtScene(stage.current,mount.current,screen.current,{getWide:()=>viewRef.current==="station",getView:()=>viewRef.current,onReady:()=>{if(!cancel&&id===revision)setEngine("webgl")},onFallback:()=>{if(!cancel&&id===revision){dispose?.();dispose=undefined;setEngine("flat");setSupported(false)}}});
   }catch{setEngine("flat");setSupported(false)}
  };
  void setup();mq.addEventListener("change",setup);
  return ()=>{cancel=true;revision++;mq.removeEventListener("change",setup);dispose?.()};
 },[three]);
 const chooseView=(mode:"focus"|"monitor"|"station")=>{viewRef.current=mode;setView(mode)};
 return <div className="crt-os-page" data-crt-os-mode={engine} data-camera-view={view}>
  <div className="crt-os-toolbar"><div className="crt-os-label"><span>ALVINDIE<span>_OS</span></span><small>FIELD STATION / CRT-01</small></div><div className="crt-os-status"><i/> {engine==="webgl"?T("SESIÓN 3D EN LÍNEA","3D SESSION ONLINE"):T("MODO DE PANTALLA","DISPLAY MODE")}</div><div className="crt-os-buttons"><a className="crt-os-language" href={(es?"/en":"/es")+routePath} lang={es?"en":"es"} aria-label={es?"English":"Español"}>{es?"EN":"ES"}</a><a href={base}><ArrowLeft size={15}/> <span>{T("Inicio","Home")}</span></a>{engine==="webgl"&&<><button onClick={()=>chooseView("focus")} data-focus-toggle aria-pressed={view==="focus"}><Focus size={15}/> {T("Cerca","Close")}</button><button onClick={()=>chooseView("monitor")} data-monitor-toggle aria-pressed={view==="monitor"}><Monitor size={15}/> Monitor</button><button onClick={()=>chooseView("station")} data-wide-toggle aria-pressed={view==="station"}><Minimize2 size={15}/> {T("Estación","Station")}</button></>}{supported&&<button data-flat-toggle onClick={()=>setThree(v=>!v)} aria-pressed={!three}>{engine==="webgl"?<Maximize2 size={15}/>:<Monitor size={15}/>} {engine==="webgl"?T("Modo plano","Flat mode"):T("Modo CRT 3D","CRT 3D mode")}</button>}</div></div>
  <div className="crt-os-stage" data-mode={engine} ref={stage}><div className="crt-os-model" ref={mount} aria-hidden="true"/><div className="crt-os-screen" ref={screen} data-crt-os-screen><Desktop base={base} embedded data={data} initialApp={initialApp} initialSelected={initialSelected} display={{mode:engine,available:supported,loading:three&&supported&&engine==="flat",choose:mode=>setThree(mode==="webgl")}}/></div>{engine==="webgl"&&<><div className="crt-os-edge-label" aria-hidden="true">HARDWARE / CRT-01 · INTERACTIVE DISPLAY</div><div className="crt-os-hint">{T("Cerca · Monitor · Estación · El escritorio permanece abierto al cambiar la vista.","Close · Monitor · Station · Apps stay open while changing view.")}</div></>}</div>
 </div>
}
