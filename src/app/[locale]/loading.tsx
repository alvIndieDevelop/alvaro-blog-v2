"use client";
import {useLocale} from "next-intl";
export default function Loading(){const es=useLocale()==="es";return <div className="os-system-state" role="status"><span>ALVINDIE_OS / BOOT</span><h1>{es?"Cargando sistema…":"Loading system…"}</h1><p>{es?"Preparando aplicaciones.":"Preparing applications."}</p></div>;}
