import { cookies } from "next/headers";
import Landing from "@/components/Landing";
import { getLandingProjects } from "@/lib/landing-data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const lang = (await cookies()).get("jfmcss-lang")?.value === "en" ? "en" : "es";
  let projects: ReturnType<typeof getLandingProjects> = [];
  try {
    projects = getLandingProjects();
  } catch {
    // sin base de datos se muestran los proyectos de respaldo
  }
  return <Landing initialLang={lang} initialProjects={projects} />;
}
