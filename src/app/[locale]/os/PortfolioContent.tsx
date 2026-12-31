"use client";
import Image from "next/image";
import {useRef,useState,type CSSProperties,type MouseEvent} from "react";
import {ArrowLeft,ArrowUpRight,ChevronLeft,ChevronRight,FolderOpen,Search,Terminal,CheckCircle2,Play,CalendarDays,Code2,Layers,ExternalLink} from "lucide-react";
import {archiveProduct as archive} from "@/lib/archive-product";
import type {OsData,OsProject,ProjectVisual} from "./content-types";

type Lang=(es:string,en:string)=>string;
const accent=(p:OsProject)=>({"--project-accent":p.caseStudy?.accent??"#aac99d"} as CSSProperties);
const clickInWindow=(e:MouseEvent<HTMLAnchorElement>,action:()=>void)=>{if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();action();}};
function Visual({visual,name,hero=false}:{visual:ProjectVisual;name:string;hero?:boolean}){
 return <div className={"portfolio-visual"+(visual.mode==="contain"?" portfolio-visual-contain":"")}><Image src={visual.src} alt={visual.label+" · "+name} fill sizes={hero?"(max-width:760px) 95vw, 950px":"(max-width:760px) 90vw, 440px"} unoptimized={visual.src.endsWith(".svg")}/></div>;
}
function Tags({tags}:{tags:string[]}){return <div className="portfolio-tags">{tags.map(t=><span key={t}>{t}</span>)}</div>;}
function Gallery({p,T}:{p:OsProject;T:Lang}){
 const visuals=p.caseStudy?.gallery??[];const [index,setIndex]=useState(0);const v=visuals[index];
 if(!v)return null;
 return <section className="portfolio-gallery" aria-label={T("Galería de proyecto","Project gallery")}>
  <div className="portfolio-section-head"><h3>{T("Galería visual","Visual gallery")}</h3><span>{index+1} / {visuals.length}</span></div>
  <div className="portfolio-gallery-main"><Visual visual={v} name={p.name} hero/>{visuals.length>1&&<><button className="portfolio-gallery-prev" type="button" onClick={()=>setIndex((index+visuals.length-1)%visuals.length)} aria-label={T("Imagen anterior","Previous image")}><ChevronLeft size={20}/></button><button className="portfolio-gallery-next" type="button" onClick={()=>setIndex((index+1)%visuals.length)} aria-label={T("Siguiente imagen","Next image")}><ChevronRight size={20}/></button></>}</div>
  <div className="portfolio-gallery-caption"><p className="portfolio-caption" aria-live="polite">{v.label}</p><a href={v.src} target="_blank" rel="noopener noreferrer" className="portfolio-outline">{T("Ampliar imagen","Full-size image")} <ArrowUpRight size={13}/></a></div>
  {visuals.length>1&&<div className="portfolio-thumbs">{visuals.map((v,i)=><button key={v.src} type="button" aria-pressed={index===i} aria-label={v.label} onClick={()=>setIndex(i)}><Visual visual={v} name={p.name}/><span>{i+1}</span></button>)}</div>}
 </section>;
}
function ProjectDemo({demo,T}:{demo:NonNullable<NonNullable<OsProject["caseStudy"]>["demo"]>;T:Lang}){
 const [slot,setSlot]=useState("10:00");const [modality,setModality]=useState("online");const [booking,setBooking]=useState<"select"|"pending"|"confirmed">("select");
 const [step,setStep]=useState(0);const [answer,setAnswer]=useState<number|null>(null);const [cli,setCli]=useState<"react"|"next">("react");
 if(demo==="archive")return <section className="portfolio-demo"><div className="portfolio-section-head"><h3>{T("Prueba Archive","Try Archive")}</h3><span>v{archive.version} / WEB</span></div><p>{T("Explora la oficina, las ventanas y las vistas alternativas en la demo real. La plantilla completa está disponible en Gumroad.","Explore the office, windows and alternative views in the real demo. The full template is available on Gumroad.")}</p><div className="portfolio-detail-actions"><a href={archive.demoUrl} target="_blank" rel="noopener noreferrer" className="portfolio-primary">{T("Abrir demo","Open demo")} <ExternalLink size={14}/></a><a href={archive.productUrl} target="_blank" rel="noopener noreferrer" className="portfolio-outline">{T("Comprar en Gumroad","Buy on Gumroad")} <ExternalLink size={14}/></a></div></section>;
 return <section className="portfolio-demo" aria-label={T("Ejemplo interactivo","Interactive example")}><div className="portfolio-section-head"><h3><Play size={16}/>{T("Ejemplo interactivo","Interactive example")}</h3><span>{T("SIMULACIÓN LOCAL","LOCAL SIMULATION")}</span></div>
 <p>{T("Demostración ilustrativa de esta funcionalidad. No está conectada al servicio real, no guarda datos ni realiza solicitudes.","Illustrative demo of this functionality. It is not connected to the real service and does not store data or send requests.")}</p>
 {demo==="booking"&&<div className="portfolio-booking">
  <div className="portfolio-demo-inner-title"><CalendarDays size={18}/><div><strong>{T("Solicitud de cita","Appointment request")}</strong><small>{T("Consulta de ejemplo · horarios ficticios","Example practice · fictional times")}</small></div></div>
  <div className="portfolio-demo-choices" role="group" aria-label={T("Horario de ejemplo","Example time")}>{["09:00","10:00","11:00"].map(t=><button key={t} type="button" disabled={booking!=="select"} aria-pressed={slot===t} onClick={()=>setSlot(t)}>{t}</button>)}</div>
  <div className="portfolio-demo-choices" role="group" aria-label={T("Modalidad","Modality")}><button type="button" disabled={booking!=="select"} aria-pressed={modality==="online"} onClick={()=>setModality("online")}>{T("En línea","Online")}</button><button type="button" disabled={booking!=="select"} aria-pressed={modality==="inperson"} onClick={()=>setModality("inperson")}>{T("Presencial","In person")}</button></div>
  <div className="portfolio-demo-status" aria-live="polite">{booking==="select"?T("Elige disponibilidad antes de enviar.","Choose availability before submitting."):booking==="pending"?T("Solicitud recibida · pendiente de confirmación profesional.","Request received · awaiting professional confirmation."):T("Cita de ejemplo confirmada.","Example appointment confirmed.")}</div>
  {booking==="select"?<button className="portfolio-primary" type="button" onClick={()=>setBooking("pending")}>{T("Simular solicitud","Simulate request")}</button>:booking==="pending"?<button className="portfolio-primary" type="button" onClick={()=>setBooking("confirmed")}>{T("Simular confirmación","Simulate confirmation")}</button>:<button className="portfolio-primary" type="button" onClick={()=>setBooking("select")}>{T("Reiniciar demo","Reset demo")}</button>}
 </div>}
 {demo==="workflow"&&<div className="portfolio-workflow">
  <div className="portfolio-demo-inner-title"><Layers size={18}/><div><strong>{T("Preparar un proyecto","Prepare a project")}</strong><small>{T("Flujo representativo · sin ejecutar agentes","Representative workflow · no agents executed")}</small></div></div>
  <ol>{[[T("Violet · planificación","Violet · planning"),T("Define el alcance","Define the scope")],[T("Investigación","Research"),T("Reúne referencias","Gather references")],[T("Revisión humana","Human review"),T("Aprueba antes de continuar","Approve before continuing")]].map(([a,b],i)=><li className={i<step?"complete":i===step?"current":""} key={a}><span>{i<step?<CheckCircle2 size={16}/>:i+1}</span><div><strong>{a}</strong><small>{b}</small></div></li>)}</ol>
  <div className="portfolio-demo-status" aria-live="polite">{step===3?T("Flujo ilustrativo finalizado.","Illustrative workflow finished."):T("Etapa","Stage")+" "+(step+1)+" / 3"}</div>
  <button className="portfolio-primary" type="button" onClick={()=>setStep(step===3?0:step+1)}>{step===3?T("Reiniciar","Restart"):step===2?T("Aprobar ejemplo","Approve example"):T("Avanzar etapa","Continue stage")}</button>
 </div>}
 {demo==="learning"&&<div className="portfolio-learning"><div className="portfolio-demo-inner-title"><Code2 size={18}/><div><strong>{T("Reto de lectura de código","Code reading challenge")}</strong><small>{T("Ejemplo breve · razonamiento sin IA","Short example · reasoning without AI")}</small></div></div><pre><code>{"const numbers = [2, 4, 6];\nconst result = numbers.filter(n => n > 3);\nconsole.log(result.length);"}</code></pre><p>{T("¿Qué imprime la consola?","What does the console print?")}</p><div className="portfolio-demo-choices">{[1,2,3].map(n=><button key={n} type="button" aria-pressed={answer===n} onClick={()=>setAnswer(n)}>{n}</button>)}</div><div className="portfolio-demo-status" aria-live="polite">{answer===null?T("Selecciona tu respuesta.","Choose your answer."):answer===2?T("Correcto: quedan 4 y 6. La longitud es 2.","Correct: 4 and 6 remain. The length is 2."):T("Inténtalo de nuevo. Revisa la condición del filtro.","Try again. Review the filter condition.")}</div></div>}
 {demo==="cli"&&<div className="portfolio-cli"><div className="portfolio-demo-inner-title"><Terminal size={18}/><div><strong>pgenerator</strong><small>{T("Selector ilustrativo de plantillas","Illustrative template selector")}</small></div></div><div className="portfolio-demo-choices"><button type="button" aria-pressed={cli==="react"} onClick={()=>setCli("react")}>React</button><button type="button" aria-pressed={cli==="next"} onClick={()=>setCli("next")}>Next.js</button></div><pre><code>{"$ pgenerator\n"+(cli==="react"?"> React\n  create-react-app-redux-mui-react-router-i18n":"> Next.js\n  next-app")+"\n\n"+T("→ Plantilla seleccionada (simulación)","→ Template selected (simulation)")}</code></pre><p>{T("Consulta el README del repositorio antes de instalar o usar las plantillas históricas.","Check the repository README before installing or using historical templates.")}</p></div>}
 </section>;
}
export default function PortfolioContent({data,base,initialSelected}:{data:OsData;base:string;initialSelected?:string}){
 const T:Lang=(a,b)=>data.locale==="es"?a:b;
 const [query,setQuery]=useState("");const [selected,setSelected]=useState(initialSelected??"");
 const root=useRef<HTMLDivElement>(null);const featured=data.projects;
 const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const matches=(p:OsProject)=>norm([p.name,p.kind,p.desc,p.state,...p.tags].join(" ")).includes(norm(query.trim()));
 const goTop=()=>requestAnimationFrame(()=>root.current?.closest(".os-window-body")?.scrollTo({top:0}));
 const open=(p:OsProject)=>{setSelected(p.id);goTop();};const back=()=>{setSelected("");goTop();};
 const project=data.projects.find(p=>p.id===selected);
 const path=(p:OsProject)=>base+"/projects/"+encodeURIComponent(p.id);
 const filteredFeatured=featured.filter(matches);
 if(project){const cs=project.caseStudy;return <div className="portfolio-shell portfolio-detail" ref={root} style={accent(project)}>
 <div className="os-path"><FolderOpen size={15}/><a href={base+"/projects"} onClick={e=>clickInWindow(e,back)}>{T("Proyectos","Projects")}</a><ChevronRight size={12}/><b>{project.name}</b></div>
 <div className="portfolio-detail-head"><a href={base+"/projects"} className="portfolio-back" onClick={e=>clickInWindow(e,back)}><ArrowLeft size={16}/>{T("Volver a proyectos","Back to projects")}</a><span className="portfolio-state">{project.state}</span></div>
 <header className="portfolio-dossier-title"><span className="os-kicker">{project.kind}</span><h2>{project.name}</h2><p>{project.desc}</p><Tags tags={project.tags}/></header>
 {cs?<><Gallery key={project.id} p={project} T={T}/><section className="portfolio-case-grid"><article><span>{T("01 / PROBLEMA","01 / PROBLEM")}</span><h3>{T("Qué resuelve","What it solves")}</h3><p>{cs.problem}</p></article><article><span>{T("02 / CONTRIBUCIÓN","02 / CONTRIBUTION")}</span><h3>{T("Mi trabajo","My work")}</h3><p>{cs.contribution}</p></article><article><span>{T("03 / ESTADO REAL","03 / REAL STATUS")}</span><h3>{T("Resultado actual","Current outcome")}</h3><p>{cs.outcome}</p></article></section>
 <section className="portfolio-features"><h3>{T("Funciones principales","Key features")}</h3><ul>{cs.features.map(f=><li key={f}><CheckCircle2 size={17}/>{f}</li>)}</ul></section>
 <section className="portfolio-tools"><h3>{T("Herramientas y tecnologías","Tools & technologies")}</h3><Tags tags={project.tags}/></section>
 {cs.demo&&<ProjectDemo key={project.id} demo={cs.demo} T={T}/>}
 </>:null}
 <div className="portfolio-detail-actions"><a className="portfolio-outline" href={path(project)}>{T("Enlace directo al proyecto","Direct project link")} <ArrowUpRight size={15}/></a>{project.url&&<a className="portfolio-outline" href={project.url} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15}/></a>}{project.homepage&&<a className="portfolio-outline" href={project.homepage} target="_blank" rel="noopener noreferrer">{T("Sitio del repositorio","Repository website")} <ArrowUpRight size={15}/></a>}</div></div>}
 return <div className="portfolio-shell" ref={root}><div className="os-path"><FolderOpen size={15}/><span>{T("Mis archivos","My files")}</span><ChevronRight size={12}/><b>{T("Proyectos","Projects")}</b></div>
 <header className="portfolio-header"><div><span className="os-kicker">{T("PORTAFOLIO / TRABAJO SELECCIONADO","PORTFOLIO / SELECTED WORK")}</span><h2>{T("Proyectos","Projects")}</h2><p>{T("Software, herramientas y videojuegos. Explora el problema, el proceso y el resultado de cada proyecto.","Software, tools and games. Explore the problem, process and outcome of each project.")}</p></div><div className="portfolio-counter"><strong>{String(featured.length).padStart(2,"0")}</strong><span>{T("CASOS DESTACADOS","FEATURED CASES")}</span></div></header>
 <div className="portfolio-controls"><p>{T("Selección de proyectos propios con contexto, imágenes y resultados.","Selected original projects with context, images and outcomes.")}</p><label className="portfolio-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} aria-label={T("Buscar proyectos","Search projects")} placeholder={T("Buscar por nombre o tecnología","Search by name or technology")}/></label></div>
 <section className="portfolio-selected"><div className="portfolio-section-head"><h3>{T("Casos de estudio","Case studies")}</h3><span>{filteredFeatured.length} / {featured.length}</span></div><div className="portfolio-grid">{filteredFeatured.map(p=><article className="portfolio-card" key={p.id} style={accent(p)}><a className="portfolio-card-cover" href={path(p)} onClick={e=>clickInWindow(e,()=>open(p))}><Visual visual={p.caseStudy!.gallery[0]} name={p.name}/><span className="portfolio-cover-state">{p.state}</span></a><div className="portfolio-card-content"><span className="portfolio-kind">{p.kind}</span><h3><a href={path(p)} onClick={e=>clickInWindow(e,()=>open(p))}>{p.name}</a></h3><p>{p.desc}</p><Tags tags={p.tags.slice(0,4)}/><a className="portfolio-card-action" href={path(p)} onClick={e=>clickInWindow(e,()=>open(p))}>{T("Ver proyecto","View project")}<ArrowUpRight size={17}/></a></div></article>)}</div></section>
 {filteredFeatured.length===0&&<p className="os-empty">{T("No hay proyectos que coincidan con la búsqueda.","No projects match the search.")}</p>}
 </div>;
}
