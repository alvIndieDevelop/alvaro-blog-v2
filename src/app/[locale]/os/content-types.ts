import type {ReactNode} from "react";
export type ProjectVisual={src:string;label:string;mode?:"contain"|"cover"};
export type CaseStudy={accent:string;problem:string;contribution:string;outcome:string;features:string[];gallery:ProjectVisual[];demo?:"booking"|"workflow"|"learning"|"archive"|"cli"};
export type OsProject={id:string;name:string;state:string;kind:string;image:string|null;imageLabel:string;desc:string;tags:string[];details:string;source:"featured"|"repository";url?:string;homepage?:string;language?:string;updatedAt?:string;caseStudy?:CaseStudy;group?:"applications"|"tools"|"practice"|"history"};
export type OsArticle={slug:string;title:string;description:string;tags:string[];date:string;author:string;readingTime:string;locale:string;isTranslated:boolean;body:ReactNode};
export type OsData={locale:"es"|"en";projects:OsProject[];articles:OsArticle[]};

export type OsAppId="welcome"|"profile"|"projects"|"blog"|"shop"|"team"|"lab"|"terminal";
