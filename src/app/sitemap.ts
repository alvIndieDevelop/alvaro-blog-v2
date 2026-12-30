import {caseIds} from "@/lib/project-cases";
import type {MetadataRoute} from "next";
import {getAllPosts} from "@/lib/blog";
import {getAllTales} from "@/lib/tavern";
import {SITE_URL} from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
 const pages=["","/about","/projects","/blog","/shop","/team","/lab","/terminal"];
 const projects=caseIds;
 return ["en","es"].flatMap(locale=>[
 ...pages.map(path=>({url:SITE_URL+"/"+locale+path,changeFrequency:"monthly" as const,priority:path===""?1:0.8})),
 ...projects.map(id=>({url:SITE_URL+"/"+locale+"/projects/"+id,changeFrequency:"monthly" as const,priority:.7})),
 ...[...getAllPosts(locale),...getAllTales(locale)].filter((p,i,list)=>p.isTranslated&&list.findIndex(x=>x.slug===p.slug)===i).map(p=>({url:SITE_URL+"/"+locale+"/blog/"+p.slug,lastModified:new Date(p.date),changeFrequency:"monthly" as const,priority:.7}))
 ]);
}
