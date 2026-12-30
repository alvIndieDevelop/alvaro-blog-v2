import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import {SITE_URL} from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
 const pages=["","/about","/forge","/library","/workshop","/tavern","/map"];
 return ["en","es"].flatMap(locale=>[
 ...pages.map(path=>({url:SITE_URL+"/"+locale+path,changeFrequency:"monthly" as const,priority:path===""?1:0.8})),
 ...getAllPosts(locale).filter(p=>p.isTranslated).map(p=>({url:SITE_URL+"/"+locale+"/library/"+p.slug,lastModified:new Date(p.date),changeFrequency:"monthly" as const,priority:.7}))
 ]);
}
