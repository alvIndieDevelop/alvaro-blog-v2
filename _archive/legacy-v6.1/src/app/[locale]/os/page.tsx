import {loadOsData} from "@/lib/os-content";
import type { Metadata } from "next";
import Desktop from "./Desktop";
import "./os.css";
export const metadata: Metadata={title:"ALVINDIE_OS · Escritorio",description:"Prototipo privado del portafolio como sistema operativo virtual.",robots:{index:false,follow:false}};
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;const data=await loadOsData(locale);return <Desktop base={"/"+locale} data={data}/>}
