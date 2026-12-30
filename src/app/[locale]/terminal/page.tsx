import {OsPage,sectionMetadata,type LocaleParams} from "../os/OsPage";
export const revalidate=21600;
export async function generateMetadata({params}:LocaleParams){const {locale}=await params;return sectionMetadata(locale,"terminal","/terminal");}
export default async function Page({params}:LocaleParams){const {locale}=await params;return <OsPage locale={locale} app="terminal" path="/terminal"/>;}
