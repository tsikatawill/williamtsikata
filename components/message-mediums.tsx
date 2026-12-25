import { PlatformIcon } from "@/components/platform-icon";
import type { CONTACT_PAGE_QUERYResult } from "@/sanity.types";

type Links = NonNullable<CONTACT_PAGE_QUERYResult>["links"];

export const MessageMediums = ({ links }: { links: Links }) => {
  return (
    <div className="space-y-4">
      {links?.map((link) => (
        <a
          key={link._id}
          href={link.url}
          className="bg-muted group flex items-center gap-4 rounded-lg p-6"
        >
          <PlatformIcon platform={link.platform} />
          <span className="text-muted-foreground flex-1 leading-0 group-hover:text-white sm:text-lg">
            {link.label}
          </span>
        </a>
      ))}
    </div>
  );
};
