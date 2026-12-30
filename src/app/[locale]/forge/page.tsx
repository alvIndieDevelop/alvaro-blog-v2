import {permanentRedirect} from "next/navigation";
import type {LocaleParams} from "../os/OsPage";
export default async function LegacyPage({params}:LocaleParams){const {locale}=await params;permanentRedirect("/"+locale+"/projects");}
