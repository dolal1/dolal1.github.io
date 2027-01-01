import Image from "next/image";
import Link from "next/link";
import { ProjectVisual } from "@/components/project-visual";
import photo from "@/content/photo.jpg";
import { otherProjects, projects } from "@/content/projects";
import { about, education, jobs, site, skills } from "@/content/site";
import { JsonLd, personId } from "@/lib/seo";

const profile = {
  "@type": "ProfilePage",
  url: site.url,
  mainEntity: {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    alternateName: site.alternateName,
    jobTitle: site.role,
    description: site.intro,
    url: site.url,
    image: site.url + photo.src,
    address: { "@type": "PostalAddress", addressLocality: "Kampala", addressCountry: "UG" },
    worksFor: { "@type": "Organization", name: "Centro Access" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Makerere University" },
    sameAs: [site.github, site.linkedin],
  },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={profile} />
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>{site.name}</h1>
            <p className="role">
              {site.role} in {site.location}
            </p>
            <p className="intro">{site.intro}</p>
            <div className="buttons">
              <a className="button" href="#projects">
                See my projects
              </a>
              <a className="button quiet" href={site.github}>
                GitHub
              </a>
            </div>
          </div>
          <Image className="photo" src={photo} alt={site.name} preload />
        </div>
      </section>

      <section className="wrap" id="projects">
        <h2>Projects</h2>
        <div className="projects">
          {projects.map((project) => (
            <article className="card" key={project.slug}>
              <ProjectVisual project={project} />
              <div className="body">
                <h3>
                  <Link href={`/projects/${project.slug}`}>{project.tagline}</Link>
                </h3>
                <p>{project.summary}</p>
                <p className="meta">{project.stack.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
        <ul className="others">
          {otherProjects.map((project) => (
            <li key={project.name}>
              <a href={project.repo}>{project.name}</a> <span className="meta">{project.stack}</span>
              <p>{project.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="wrap split">
          <h2>About</h2>
          <div>
            {about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" id="experience">
        <h2>Experience</h2>
        {jobs.map((job) => (
          <article className="split job" key={job.title}>
            <div>
              <p className="dates">{job.dates}</p>
              {job.note && <p className="meta">{job.note}</p>}
            </div>
            <div>
              <h3>{job.title}</h3>
              <p className="company">{job.company}, Kampala</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="wrap">
        <h2>Skills and education</h2>
        <dl>
          {skills.map(([area, tools]) => (
            <div className="split skill" key={area}>
              <dt>{area}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
          <div className="split skill">
            <dt>Education</dt>
            <dd>{education}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
