"use client";
import { useEffect, useRef, useState } from "react";

export default function HeroAtmosphere() {
 const stage=useRef<HTMLDivElement>(null),mount=useRef<HTMLDivElement>(null);
 const dispose=useRef<(()=>void)|null>(null);const pausedRef=useRef(false);
 const [paused,setPaused]=useState(false);
 const [reduced,setReduced]=useState(false);
 const [engine,setEngine]=useState<"css"|"webgl">("css");
 useEffect(()=>{
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktop=window.matchMedia("(min-width: 900px)");
  let disposed=false,revision=0;
  const setup=async()=>{
   const id=++revision;dispose.current?.();dispose.current=null;setEngine("css");setReduced(media.matches);
   if(media.matches||!desktop.matches||!mount.current||!stage.current)return;
   try{
    const {makeCrtScene}=await import("@/components/terminal/crt-scene");
    if(disposed||id!==revision||!mount.current||!stage.current)return;
    const dummy=document.createElement("div");
    const root=stage.current.closest(".alvindie-proto") as HTMLElement|null;
    dispose.current=makeCrtScene(stage.current,mount.current,dummy,{
      background:true,pointerTarget:root||document.body,
      getWide:()=>true,getPaused:()=>pausedRef.current,
      getScroll:()=>Math.min(1,window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)),
      onReady:()=>{if(!disposed&&id===revision)setEngine("webgl")},
      onFallback:()=>{if(!disposed&&id===revision){dispose.current?.();dispose.current=null;setEngine("css")}}
    });
   }catch{setEngine("css")}
  };
  void setup();media.addEventListener("change",setup);desktop.addEventListener("change",setup);
  return ()=>{disposed=true;revision++;media.removeEventListener("change",setup);desktop.removeEventListener("change",setup);dispose.current?.();dispose.current=null};
 },[]);
 const toggle=()=>{const value=!pausedRef.current;pausedRef.current=value;setPaused(value)};
 return <>
  <div ref={stage} className="proto-atmos proto-atmos-station" aria-hidden="true" data-engine={engine} data-playing={!paused&&!reduced?"on":"off"}><div className="proto-atmos-canvas" ref={mount}/><div className="proto-atmos-glow"/><div className="proto-atmos-vignette"/></div>
  <button type="button" className="proto-motion" aria-pressed={paused||reduced} disabled={reduced} onClick={toggle}><span aria-hidden="true">{paused||reduced?"▶":"Ⅱ"}</span> {reduced?"Fondo estático":paused?"Activar fondo":"Pausar fondo"}</button>
 </>;
}
