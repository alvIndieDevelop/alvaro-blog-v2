import {loadOsData} from "@/lib/os-content";
import type {Metadata} from "next";
import CrtDesktop from "./CrtDesktop";
import "../os/os.css";
import "./os-crt.css";
export const metadata:Metadata={title:"ALVINDIE_OS · Estación CRT 3D",description:"Escritorio virtual interactivo dentro de un CRT 3D original.",robots:{index:false,follow:false}};
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;const data=await loadOsData(locale);return <CrtDesktop base={"/"+locale} data={data}/>}
