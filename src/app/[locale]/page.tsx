import type {Metadata} from "next";
import CrtDesktop from "./os-3d/CrtDesktop";
import {loadOsData} from "@/lib/os-content";
import "./os/os.css";
import "./os-3d/os-crt.css";
export const revalidate=21600;
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;return {title:locale==="es"?"Álvaro Martín Caballero · ALVINDIE_OS":"Alvaro Martin Caballero · ALVINDIE_OS",alternates:{canonical:"/"+locale,languages:{en:"/en",es:"/es","x-default":"/en"}}};}
export default async function HomePage({params}:{params:Promise<{locale:string}>}){const {locale}=await params;const data=await loadOsData(locale);return <CrtDesktop base={"/"+locale} data={data}/>;}
