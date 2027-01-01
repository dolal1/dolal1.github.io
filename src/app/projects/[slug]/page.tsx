import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Illustration } from "@/components/project-visual";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { JsonLd, personId, sharing } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  return {
    title: project.searchTitle,
    description: project.summary,
    ...sharing(project.shareImage, `${project.tagline}, by ${site.name}`),
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const others = projects.filter((other) => other !== project);

  return (
    <main>
      <JsonLd
        data={{
          "@type": "SoftwareSourceCode",
          name: project.name,
          description: project.summary,
          url: `${site.url}/projects/${project.slug}`,
          codeRepository: project.repo,
          author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
        }}
      />
      <header className="project-hero">
        <div className="wrap">
          <Link href="/#projects">← All projects</Link>
          <h1>{project.tagline}</h1>
          <p className="intro">{project.summary}</p>
          <div className="buttons">
            <a className="button" href={project.repo}>
              View the code
            </a>
          </div>
        </div>
      </header>

      <div className="wrap">
        <dl className="facts">
          <div>
            <dt>Project</dt>
            <dd>{project.name}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>

        <section className="split">
          <h2>Why I built it</h2>
          <div>
            {project.background.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>

        <section className="shots">
          <h2>What it looks like</h2>
          {project.screenshots.map(({ image, alt, caption }) => (
            <figure key={caption}>
              <Image src={image} alt={alt} />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
          {project.illustration && (
            <figure>
              <Illustration name={project.illustration.name} />
              <figcaption>{project.illustration.caption}</figcaption>
            </figure>
          )}
        </section>

        <section>
          <h2>Main decisions</h2>
          <div className="decisions">
            {project.decisions.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="split">
          <h2>How it’s tested</h2>
          <ul>
            {project.testing.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </section>

        {project.limits && (
          <section className="split">
            <h2>Limits</h2>
            <ul>
              {project.limits.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="split">
          <h2>Other projects</h2>
          <ul>
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={`/projects/${other.slug}`}>{other.tagline}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
