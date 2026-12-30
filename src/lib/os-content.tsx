import { getAllPosts,getPostBySlug,articleBody } from "@/lib/blog";
import {getAllTales,getTaleBySlug} from "@/lib/tavern";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type {OsData} from "@/app/[locale]/os/content-types";

import {featuredProjects} from "@/lib/project-cases";
export async function loadOsData(locale:string):Promise<OsData>{
 const es=locale==="es";const lang=es?"es":"en";
 const articles=[...getAllPosts(lang),...getAllTales(lang)].filter((meta,i,list)=>list.findIndex(m=>m.slug===meta.slug)===i).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).flatMap(meta=>{const post=getPostBySlug(meta.slug,lang)||getTaleBySlug(meta.slug,lang);if(!post)return [];return [{slug:post.slug,title:post.title,description:post.description,tags:post.tags,date:post.date,author:post.author,readingTime:post.readingTime,locale:post.locale,isTranslated:post.isTranslated,body:<MDXRemote source={articleBody(post.content,post.title)} options={{mdxOptions:{remarkPlugins:[remarkGfm]}}}/>}];});
 return {locale:lang,projects:featuredProjects(es),articles};
}
