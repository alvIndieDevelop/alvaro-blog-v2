export const SITE_URL="https://blog.alvaroindie.dev";
export const isPrivatePreview=(()=>{try{const u=new URL(process.env.NEXT_PUBLIC_SITE_URL||SITE_URL);return u.hostname==="localhost"||u.hostname==="127.0.0.1"||u.hostname==="::1";}catch{return false}})();
export const localeAlternates=(locale:string,path="")=>({canonical:`/${locale}${path}`,languages:{en:`/en${path}`,es:`/es${path}`,"x-default":`/en${path}`}});
