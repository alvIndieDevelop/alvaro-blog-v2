import type {Metadata} from "next";
import {getAllSlugs,getPostBySlug} from "@/lib/blog";
import {getAllTaleSlugs,getTaleBySlug} from "@/lib/tavern";
import {localeAlternates} from "@/lib/site";
import {OsPage} from "../../os/OsPage";
type Props={params:Promise<{locale:string;slug:string}>};
export const revalidate=21600;
export function generateStaticParams(){return Array.from(new Set([...getAllSlugs(),...getAllTaleSlugs()])).map(slug=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {locale,slug}=await params;const post=getPostBySlug(slug,locale)||getTaleBySlug(slug,locale);
 if(!post)return {title:locale==="es"?"Artículo no encontrado":"Article not found"};
 return {title:post.title,description:post.description,alternates:localeAlternates(locale,"/blog/"+slug),openGraph:{title:post.title,description:post.description,type:"article",publishedTime:post.date,authors:[post.author],tags:post.tags}};
}
export default async function Page({params}:Props){const {locale,slug}=await params;return <OsPage locale={locale} app="blog" path={"/blog/"+slug} selected={slug}/>;}
