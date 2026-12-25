import { PlatformIcon } from "@/components/platform-icon";
import type { ContactLink } from "@/sanity.types";
import { getSiteSettings } from "@/sanity/lib/site-settings";

const platformNames: Record<ContactLink["platform"], string | null> = {
  email: "Email",
  github: "GitHub",
  linkedin: "LinkedIn",
  x: "X",
  other: null,
};

export async function Footer() {
  const settings = await getSiteSettings();
  const footer = settings?.footer;

  return (
    <footer className="mt-10" id="footer">
      <div className="container">
        <div className="mb-10 border-b-[0.2px] border-(--color-border-subtle)" />

        <div className="flex flex-col items-start justify-between gap-10 pb-10 text-sm font-light text-[var(--color-text-secondary)] md:flex-row md:items-end">
          <div className="flex flex-col items-start gap-2">
            <p className="flex items-center gap-2">
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 512 512"
                height="1em"
                width="1em"
              >
                <path d="M458.4 64.3C400.6 15.7 311.3 23 256 79.3 200.7 23 111.4 15.6 53.6 64.3-21.6 127.6-10.6 230.8 43 285.5l175.4 178.7c10 10.2 23.4 15.9 37.6 15.9 14.3 0 27.6-5.6 37.6-15.8L469 285.6c53.5-54.7 64.7-157.9-10.6-221.3zm-23.6 187.5L259.4 430.5c-2.4 2.4-4.4 2.4-6.8 0L77.2 251.8c-36.5-37.2-43.9-107.6 7.3-150.7 38.9-32.7 98.9-27.8 136.5 10.5l35 35.7 35-35.7c37.8-38.5 97.8-43.2 136.5-10.6 51.1 43.1 43.5 113.9 7.3 150.8z" />
              </svg>
              {footer?.creditText}{" "}
              <a
                href={footer?.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                {footer?.creditLinkText}
              </a>
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <div className="flex items-center gap-2">
              {footer?.links?.map((link) => (
                <a
                  key={link._id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={platformNames[link.platform] ?? link.label}
                  className="transition-opacity duration-(--duration-fast) hover:opacity-70"
                >
                  <PlatformIcon platform={link.platform} />
                </a>
              ))}
            </div>

            <span className="block text-(--color-text-muted)">
              {footer?.copyright} &copy; {new Date().getFullYear()}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
