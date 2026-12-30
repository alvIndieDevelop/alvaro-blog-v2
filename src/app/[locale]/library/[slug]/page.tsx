import {permanentRedirect} from "next/navigation";
export default async function LegacyArticle({params}:{params:Promise<{locale:string;slug:string}>}){const {locale,slug}=await params;permanentRedirect("/"+locale+"/blog/"+encodeURIComponent(slug));}
