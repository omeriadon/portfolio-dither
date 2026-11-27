import Link from "next/link";
import { AppIcon } from "@/components/AppIcon";
import { Hero } from "@/components/Hero";
import { Shared, PageTransition } from "@/components/PageTransition";
import { RichText } from "@/components/RichText";
import { projects, projectSlug, site } from "@/data";

/** Apps shown on the home page; the full list lives on /projects. */
const FEATURED = ["Bayer", "Stipple", "Ergo"];
const featured = FEATURED.flatMap((name) => projects.filter((p) => p.name === name));

export default function Home() {
  return (
    <PageTransition side="left">
      <Hero>
        <h1 className="font-pixel text-[40px] leading-15 sm:text-[60px] sm:leading-22.5">
          {site.name}
        </h1>
      </Hero>

      <div className="mx-auto flex max-w-3xl flex-col gap-20 px-6 pb-24">
        <section className="flex flex-col gap-6">
          {site.about.map((paragraph, i) => (
            <p key={i} className="max-w-prose leading-relaxed">
              <RichText text={paragraph} />
            </p>
          ))}
        </section>

        <section className="flex flex-col gap-8">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-pixel text-[30px] leading-11.25">Apps</h2>
            <Link
              href="/projects"
              className="text-sm text-muted underline decoration-subtle underline-offset-4 hover:text-foreground hover:decoration-foreground"
            >
              all projects →
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {featured.map((project) => (
              <li key={project.name}>
                <Link
                  href={`/projects#${projectSlug(project.name)}`}
                  className="group flex flex-col items-start gap-3"
                >
                  <Shared name={`icon-${projectSlug(project.name)}`}>
                    <AppIcon name={project.name} icon={project.icon} iconDark={project.iconDark} />
                  </Shared>
                  <div className="flex flex-col gap-1">
                    <Shared name={`title-${projectSlug(project.name)}`}>
                      <span className="w-fit font-pixel text-[20px] leading-[30px] sm:text-[30px] sm:leading-10 group-hover:underline group-hover:decoration-subtle group-hover:underline-offset-4">
                        {project.name}
                      </span>
                    </Shared>
                    {project.status && (
                      <span className="text-xs text-muted">{project.status}</span>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageTransition>
  );
}
