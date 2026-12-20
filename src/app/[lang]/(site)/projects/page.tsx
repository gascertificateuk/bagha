import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { projects } from "@/lib/data/sample";
import { ProjectCard } from "@/components/cards";
import { PageIntro } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.project.allProjects };
}

export default async function ProjectsPage() {
  const { t, lang } = await getDictionary();
  return (
    <>
      <PageIntro eyebrow={t.nav.projects} title={t.project.allProjects} text={t.project.allProjectsText} />
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => <ProjectCard key={p.id} p={p} t={t} lang={lang} />)}
        </div>
        <p className="mt-8 text-center text-xs text-muted">{t.common.sampleData}</p>
      </section>
    </>
  );
}
