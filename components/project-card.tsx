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
        src={urlFor(project.image).width(1200).height(630).url()}
        alt={project.image.alt ?? ""}
        width={1200}
        height={630}
        sizes="(min-width: 896px) 440px, (min-width: 640px) 50vw, 100vw"
        className="bg-muted border-border aspect-[1200/630] w-full border-b object-cover"
      />
      <div className="flex items-start justify-between gap-4 p-4">
        <div className="min-w-0">
          <h3 className="font-heading text-foreground text-xl font-semibold">
            {project.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-(--color-text-secondary)">
            {project.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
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
