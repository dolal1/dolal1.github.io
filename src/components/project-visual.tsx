import Image from "next/image";
import type { Project } from "@/content/projects";
import { CommitGate } from "./commit-gate";

/** The picture on a project's card: its first screenshot, or the terminal example. */
export function ProjectVisual({ project }: { project: Project }) {
  const cover = project.screenshots[0];
  return (
    <div className="visual">{cover ? <Image src={cover.image} alt={cover.alt} /> : <CommitGate />}</div>
  );
}
