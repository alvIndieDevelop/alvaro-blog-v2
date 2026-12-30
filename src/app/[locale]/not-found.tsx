"use client";
import {useLocale} from "next-intl";
export default function NotFound(){const locale=useLocale();const es=locale==="es";return <div className="os-system-state"><span>ALVINDIE_OS / 404</span><h1>{es?"Página no encontrada":"Page not found"}</h1><p>{es?"El archivo no existe o se ha movido.":"This file does not exist or has moved."}</p><a href={"/"+locale}>{es?"Volver al inicio":"Return home"}</a></div>;}
