"use client";

import { Hammer, LayoutGrid, List } from "lucide-react";
import { useEffect, useState } from "react";

import { EmptyState } from "@/components/empty-state";
import { ProjectCard } from "@/components/project-card";
import { ProjectListItem } from "@/components/project-list-item";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import type { PROJECTS_PAGE_QUERYResult } from "@/sanity.types";

export function ProjectsSection({ page, projects }: PROJECTS_PAGE_QUERYResult) {
  const isMobile = useIsMobile();
  const [view, setView] = useState<"grid" | "list">("grid");

  useEffect(() => {
    setView(isMobile ? "list" : "grid");
  }, [isMobile]);

  if (projects.length === 0) {
    return <EmptyState icon={Hammer} content={page?.emptyState} />;
  }

  return (
    <section className="py-6">
      <div className="mb-4 flex items-center justify-end">
        <div className="bg-muted flex items-center gap-0.5 rounded-md p-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setView("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={cn(
              "cursor-pointer",
              view === "grid"
                ? "bg-primary/10 hover:bg-primary/10 text-primary hover:text-primary"
                : "text-muted-foreground hover:bg-primary/5",
            )}
          >
            <LayoutGrid className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setView("list")}
            aria-label="List view"
            aria-pressed={view === "list"}
            className={cn(
              "cursor-pointer",
              view === "list"
                ? "bg-primary/10 hover:bg-primary/10 text-primary hover:text-primary"
                : "text-muted-foreground hover:bg-primary/5",
            )}
          >
            <List className="size-4" />
          </Button>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col">
          {projects.map((project) => (
            <ProjectListItem key={project._id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
