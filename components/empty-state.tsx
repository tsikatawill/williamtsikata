import type { LucideIcon } from "lucide-react";

import type { EmptyState as EmptyStateContent } from "@/sanity.types";

export function EmptyState({
  icon: Icon,
  content,
  children,
}: {
  icon: LucideIcon;
  content?: Pick<EmptyStateContent, "heading" | "message"> | null;
  children?: React.ReactNode;
}) {
  return (
    <section className="py-6">
      <div className="border-border bg-muted/30 flex flex-col items-center justify-center rounded-lg border py-16 text-center">
        <Icon className="text-muted-foreground mb-3 size-8" />
        <p className="font-heading text-foreground text-lg font-semibold">
          {content?.heading}
        </p>
        <p className="text-muted-foreground mt-1 text-sm whitespace-pre-line">
          {content?.message}
        </p>
        {children}
      </div>
    </section>
  );
}
