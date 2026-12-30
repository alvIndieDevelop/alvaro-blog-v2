import type { Metadata } from "next";
import TerminalExperience from "@/components/terminal/TerminalExperience";

export const metadata: Metadata = {
  title: "Terminal ALVINDIE_OS | Alvindie",
  description: "An optional interactive CRT archive for projects, articles, and experiments.",
  robots: { index: false, follow: false },
};

export default async function TerminalPage({params}:{params:Promise<{locale:string}>}){
  const {locale}=await params;
  return <TerminalExperience locale={locale}/>;
}
