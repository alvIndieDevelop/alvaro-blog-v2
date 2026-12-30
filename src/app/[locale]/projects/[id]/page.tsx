import type {Metadata} from "next";
import {caseIds} from "@/lib/project-cases";
import {loadOsData} from "@/lib/os-content";
import {localeAlternates} from "@/lib/site";
import {OsPage} from "../../os/OsPage";
type Props={params:Promise<{locale:string;id:string}>};
export const revalidate=21600;
export function generateStaticParams(){return caseIds.map(id=>({id}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {locale,id}=await params;const data=await loadOsData(locale);const project=data.projects.find(p=>p.id===id);return project?{title:project.name,description:project.desc,alternates:localeAlternates(locale,"/projects/"+id)}:{title:locale==="es"?"Proyecto no encontrado":"Project not found"};}
export default async function Page({params}:Props){const {locale,id}=await params;return <OsPage locale={locale} app="projects" path={"/projects/"+id} selected={id}/>;}
