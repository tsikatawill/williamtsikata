import { ExternalLink, Github } from "lucide-react";

import type { PROJECTS_PAGE_QUERYResult } from "@/sanity.types";
import { urlFor } from "@/sanity/lib/image";
import Image from "next/image";
import Link from "next/link";

type Project = PROJECTS_PAGE_QUERYResult["projects"][number];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group border-border bg-card hover:border-primary/40 overflow-hidden rounded-lg border transition-colors">
      <Image
        src={urlFor(project.image).width(800).height(800).url()}
        alt={project.image.alt ?? ""}
        width={800}
        height={800}
        sizes="(min-width: 768px) 300px, (min-width: 640px) 50vw, 100vw"
        className="bg-muted aspect-square w-full object-cover"
      />
      <div className="flex items-start justify-between gap-2 p-3">
        <div>
          <h3 className="font-heading text-foreground text-lg font-semibold">
            {project.title}
          </h3>
          <p className="text-sm">{project.description}</p>
        </div>

        <div className="flex items-center gap-1">
          {project.previewUrl && (
            <Link
              href={project.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-md p-1.5 transition-colors"
              aria-label={`Preview ${project.title}`}
            >
              <ExternalLink className="size-4" />
            </Link>
          )}
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-md p-1.5 transition-colors"
              aria-label={`GitHub repo for ${project.title}`}
            >
              <Github className="size-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
