import {OsPage,sectionMetadata,type LocaleParams} from "../os/OsPage";
export const revalidate=21600;
export async function generateMetadata({params}:LocaleParams){const {locale}=await params;return sectionMetadata(locale,"projects","/projects");}
export default async function Page({params}:LocaleParams){const {locale}=await params;return <OsPage locale={locale} app="projects" path="/projects"/>;}
