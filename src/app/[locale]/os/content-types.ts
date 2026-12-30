import type {ReactNode} from "react";
export type OsProject={id:string;name:string;state:string;kind:string;image:string|null;imageLabel:string;desc:string;tags:string[];details:string;source:"featured"|"repository";url?:string;homepage?:string;language?:string;updatedAt?:string};
export type OsArticle={slug:string;title:string;description:string;tags:string[];date:string;author:string;readingTime:string;locale:string;isTranslated:boolean;body:ReactNode};
export type OsData={locale:"es"|"en";projects:OsProject[];articles:OsArticle[];repositoryCount:number};

export type OsAppId="welcome"|"profile"|"projects"|"blog"|"shop"|"team"|"lab"|"terminal";
