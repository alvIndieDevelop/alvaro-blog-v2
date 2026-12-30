import type { MetadataRoute } from "next";
import {SITE_URL,isPrivatePreview} from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
 if(isPrivatePreview)return {rules:{userAgent:"*",disallow:"/"}};
 return {rules:{userAgent:"*",allow:"/",disallow:["/api/","/_next/"]},sitemap:SITE_URL+"/sitemap.xml"};
}
