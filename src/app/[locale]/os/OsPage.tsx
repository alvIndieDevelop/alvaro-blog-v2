import type {Metadata} from "next";
import {notFound} from "next/navigation";
import CrtDesktop from "../os-3d/CrtDesktop";
import {loadOsData} from "@/lib/os-content";
import {localeAlternates} from "@/lib/site";
import type {OsAppId} from "./content-types";
import "./os.css";
import "../os-3d/os-crt.css";

export type LocaleParams={params:Promise<{locale:string}>};
const labels:Record<OsAppId,[string,string]>={welcome:["Inicio","Home"],profile:["Sobre mí","About me"],projects:["Proyectos","Projects"],blog:["Blog","Blog"],shop:["Tienda","Store"],team:["Equipo","Team"],lab:["Laboratorio","Lab"],terminal:["Terminal","Terminal"]};

export function sectionMetadata(locale:string,app:OsAppId,path:string,flat=false):Metadata{
 return {title:labels[app][locale==="es"?0:1],alternates:localeAlternates(locale,flat?"":path),...(flat?{robots:{index:false,follow:true}}:{})};
}
export async function OsPage({locale,app="welcome",path="",selected,flat=false}:{locale:string;app?:OsAppId;path?:string;selected?:string;flat?:boolean}){
 const data=await loadOsData(locale);
 if(selected && ((app==="blog"&&!data.articles.some(a=>a.slug===selected))||(app==="projects"&&!data.projects.some(p=>p.id===selected))))notFound();
 return <CrtDesktop base={"/"+locale} data={data} initialApp={app} initialSelected={selected} routePath={path} forceFlat={flat}/>;
}
