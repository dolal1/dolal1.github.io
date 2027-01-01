import Image from "next/image";
import type { Project } from "@/content/projects";
import { CommitGate } from "./commit-gate";
import { QuoteLog } from "./quote-log";

const illustrations = { "commit-gate": CommitGate, "quote-log": QuoteLog };

/** The drawing for a project that has no screens of its own. */
export function Illustration({ name }: { name: keyof typeof illustrations }) {
  const Drawing = illustrations[name];
  return <Drawing />;
}

/** The picture on a project's card: its first screenshot, or its drawing. */
export function ProjectVisual({ project }: { project: Project }) {
  const cover = project.screenshots[0];
  return (
    <div className="visual">
      {cover && <Image src={cover.image} alt={cover.alt} />}
      {!cover && project.illustration && <Illustration name={project.illustration.name} />}
    </div>
  );
}
