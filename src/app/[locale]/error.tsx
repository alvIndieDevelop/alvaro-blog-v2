"use client";
import {useLocale} from "next-intl";
export default function Error({reset}:{error:Error & {digest?:string};reset:()=>void}){const locale=useLocale();const es=locale==="es";return <div className="os-system-state" role="alert"><span>ALVINDIE_OS / SYSTEM ERROR</span><h1>{es?"No pudimos cargar esta página":"Unable to load this page"}</h1><button onClick={reset}>{es?"Reintentar":"Try again"}</button><a href={"/"+locale}>{es?"Volver al inicio":"Return home"}</a></div>;}
