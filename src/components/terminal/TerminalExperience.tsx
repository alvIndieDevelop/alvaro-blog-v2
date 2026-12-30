"use client";
import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import type { FormEvent, KeyboardEvent } from "react";
import styles from "./terminal.module.css";

type Pane="help"|"about"|"projects"|"blog"|"shop"|"lab"|"clear"|"unknown";
type Props={ locale:string };
export default function TerminalExperience({locale}:Props){
  const es=locale==="es";
  const T=(a:string,b:string)=>es?a:b;
  const stageRef=useRef<HTMLDivElement>(null), mountRef=useRef<HTMLDivElement>(null), screenRef=useRef<HTMLDivElement>(null);
  const inputRef=useRef<HTMLInputElement>(null);
  const [mode,setMode]=useState<"flat"|"webgl">("flat");
  const [motion,setMotion]=useState(true);
  const [wide,setWide]=useState(false);
  const wideRef=useRef(false);
  const [pane,setPane]=useState<Pane>("help");
  const [command,setCommand]=useState("");
  const [last,setLast]=useState("");
  const [history,setHistory]=useState<string[]>([]);
  const index=useRef(-1);
  useEffect(()=>{
    const mq=window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 959px)");
    let cancel=false, dispose:(()=>void)|undefined;
    const setup=async()=>{
      dispose?.();dispose=undefined;setMode("flat");
      if(!motion||mq.matches||!stageRef.current||!mountRef.current||!screenRef.current)return;
      try{
        const m=await import("./crt-scene");
        if(cancel||mq.matches||!stageRef.current||!mountRef.current||!screenRef.current)return;
        dispose=m.makeCrtScene(stageRef.current,mountRef.current,screenRef.current,{onReady:()=>{if(!cancel)setMode("webgl")},onFallback:()=>{dispose?.();dispose=undefined;setMode("flat")},getWide:()=>wideRef.current});
      }catch{setMode("flat")}
    };
    void setup();mq.addEventListener("change",setup);
    return ()=>{cancel=true;mq.removeEventListener("change",setup);dispose?.()}
  },[motion]);

  const commands=[["help",T("Comandos disponibles","Available commands")],["about",T("Sobre Álvaro","About Alvaro")],["projects",T("Proyectos · portafolio","Projects · portfolio")],["blog",T("Blog · artículos","Blog · articles")],["shop",T("Tienda · recursos","Store · resources")],["lab",T("Laboratorio · experimentos","Lab · experiments")]] as const;
  const run=(value:string)=>{
    const raw=value.trim();if(!raw)return;
    const v=raw.toLowerCase();setLast(raw.slice(0,80));setHistory(h=>[...h.slice(-19),raw.slice(0,80)]);index.current=-1;setCommand("");
    if(["help","ls","menu","?"].includes(v))setPane("help");
    else if(["about","perfil","whoami"].includes(v))setPane("about");
    else if(["projects","forge","forja","portfolio","proyectos"].includes(v))setPane("projects");
    else if(["blog","library","biblioteca","articulos"].includes(v))setPane("blog");
    else if(["shop","store","mercado","tienda"].includes(v))setPane("shop");
    else if(["lab","laboratorio","workshop","taller"].includes(v))setPane("lab");
    else if(v==="clear")setPane("clear");
    else setPane("unknown");
  };
  const submit=(e:FormEvent)=>{e.preventDefault();run(command)};
  const onKey=(e:KeyboardEvent<HTMLInputElement>)=>{
    if(e.key==="ArrowUp"){e.preventDefault();index.current=Math.min(history.length-1,index.current+1);if(index.current>=0)setCommand(history[history.length-1-index.current])}
    if(e.key==="ArrowDown"){e.preventDefault();index.current=Math.max(-1,index.current-1);setCommand(index.current<0?"":history[history.length-1-index.current])}
  };
  const direct=(p:"/forge"|"/about"|"/library"|"/workshop",label:string)=><Link className={styles.screenLink} href={p}>{label} ↗</Link>;
  return <section className={styles.root}>
    <div className={styles.topbar}><div><span className={styles.eyebrow}>ALVINDIE / FIELD STATION 01</span><h1>{T("Terminal ALVINDIE_OS","ALVINDIE_OS Terminal")}</h1><p>{T("Explora proyectos, publicaciones y experimentos desde una consola de archivo.","Explore projects, writing, and experiments through an archive console.")}</p></div>
      <div className={styles.controls}><Link href="/" className={styles.outline}>{T("← Volver al sitio","← Back to website")}</Link>{mode==="webgl"&&<button type="button" className={styles.outline} aria-pressed={wide} onClick={()=>{wideRef.current=!wideRef.current;setWide(wideRef.current)}}>{wide?T("Acercar CRT","Focus CRT"):T("Ver estación completa","View full station")}</button>}<button type="button" className={styles.outline} data-motion-toggle onClick={()=>setMotion(x=>!x)} aria-pressed={!motion}>{motion?T("Vista estática","Static view"):T("Activar 3D","Enable 3D")}</button></div></div>
    <div ref={stageRef} className={styles.stage} data-mode={mode}>
      <div ref={mountRef} className={styles.canvas} aria-hidden="true"/>
      <div className={styles.decor} aria-hidden="true"><span>SEC. 01 / TERMINAL</span><span>PRIVATE BUILD // V.01</span></div>
      <div ref={screenRef} className={styles.monitor} data-crt-screen>
        <div className={styles.screenHeader}><b>ALVINDIE<span className={styles.glow}>_OS</span></b><span><i/> {T("EN LÍNEA","ONLINE")}</span></div>
        <div className={styles.screenBody} aria-live="polite" aria-atomic="true">
          {pane==="help"&&<><p className={styles.lead}>{T("BIENVENIDO, EXPLORADOR.","WELCOME, EXPLORER.")}</p><p>{T("Soy Álvaro Martín Caballero. Selecciona un archivo del estudio o escribe un comando.", "I'm Álvaro Martín Caballero. Choose a studio archive or type a command.")}</p><div className={styles.commandGrid}>{commands.filter(c=>c[0]!=="help").map(([c,l])=><button type="button" key={c} onClick={()=>run(c)}><code>{c}</code><span>{l}</span><b>↗</b></button>)}</div></>}
          {pane==="about"&&<><p className={styles.lead}>{T("ARCHIVO / SOBRE MÍ","ARCHIVE / ABOUT")}</p><p>{T("Álvaro Martín Caballero · desarrollador full-stack e indie en Panamá. Software, videojuegos y experimentos con IA.","Álvaro Martín Caballero · full-stack and indie developer in Panama. Software, games, and AI experiments.")}</p>{direct("/about",T("Abrir perfil profesional","Open professional profile"))}</>}
          {pane==="projects"&&<><p className={styles.lead}>{T("ARCHIVO / PROYECTOS","ARCHIVE / PROJECTS")}</p><ul className={styles.list}><li><b>PsychoHub</b> — {T("beta · agenda de psicología","beta · psychology scheduling")}</li><li><b>Violet Core</b> — {T("en desarrollo · entorno IA","in development · AI workspace")}</li><li><b>Neon Rift</b> — {T("prototipo · plataformas 2D","prototype · 2D platformer")}</li></ul>{direct("/forge",T("Abrir proyectos","Open projects"))}</>}
          {pane==="blog"&&<><p className={styles.lead}>{T("ARCHIVO / BLOG","ARCHIVE / BLOG")}</p><p>{T("Tutoriales, devlogs y notas sobre desarrollo y tecnología. Los artículos se leen en el blog.","Tutorials, devlogs and notes on development and technology. Read articles in the blog.")}</p>{direct("/library",T("Abrir blog","Open blog"))}</>}
          {pane==="shop"&&<><p className={styles.lead}>{T("ARCHIVO / TIENDA","ARCHIVE / STORE")}</p><p>{T("Próximamente: plantillas, guías, herramientas y assets propios. La integración de Gumroad aún está en preparación; no hay compras habilitadas.","Coming soon: original templates, guides, tools and assets. Gumroad integration is in preparation; purchases are not enabled.")}</p><span className={styles.status}>{T("ESTADO: PREPARACIÓN","STATUS: PREPARATION")}</span></>}
          {pane==="lab"&&<><p className={styles.lead}>{T("ARCHIVO / LABORATORIO","ARCHIVE / LAB")}</p><p>{T("Laboratorio de pruebas, juegos y experimentos tecnológicos. Proyectos en evolución, no demos de producción.","Laboratory for tests, games, and technical experiments. Evolving work, not production releases.")}</p>{direct("/workshop",T("Abrir laboratorio","Open lab"))}</>}
          {pane==="clear"&&<p>{T("Pantalla limpia. Escribe help para volver al índice.","Screen cleared. Type help to return to the index.")}</p>}
          {pane==="unknown"&&<><p className={styles.warn}>{T("Comando no reconocido:","Unknown command:")} {last}</p><p>{T("Escribe help. Esta consola es una interfaz del portafolio, no una shell del sistema.","Type help. This console is a portfolio interface, not a system shell.")}</p></>}
          {pane!=="help"&&<button type="button" className={styles.back} onClick={()=>run("help")}>{T("← Índice de archivos","← Archive index")}</button>}
        </div>
        <form className={styles.prompt} onSubmit={submit}><label htmlFor="crt-command"><span aria-hidden="true">visitor@alvindie:</span><span className={styles.glow}>~$</span><span className="sr-only">{T("Comando de terminal","Terminal command")}</span></label><input id="crt-command" ref={inputRef} value={command} onChange={e=>setCommand(e.target.value)} onKeyDown={onKey} placeholder="help" autoComplete="off" spellCheck={false} autoCapitalize="none" maxLength={80}/><button type="submit" title={T("Ejecutar comando","Run command")} aria-label={T("Ejecutar comando","Run command")}>↵</button></form>
      </div>
      <div className={styles.stageFooter}><span><i/> {mode==="webgl"?"WEBGL / THREE.JS":T("MODO ACCESIBLE / ESTÁTICO","ACCESSIBLE / STATIC MODE")}</span><span>{T("Navega con botones o comandos · Sin acceso al sistema","Navigate with buttons or commands · No system access")}</span></div>
    </div>
    <div className={styles.shortcuts} aria-label={T("Accesos directos","Direct links")}><Link href="/forge">{T("Proyectos","Projects")} ↗</Link><Link href="/library">{"Blog"} ↗</Link><Link href="/about">{T("Sobre mí","About")} ↗</Link><button onClick={()=>run("shop")} type="button">{T("Tienda · próximamente","Store · coming soon")}</button><Link href="/workshop">{T("Laboratorio","Lab")} ↗</Link></div>
  </section>
}
