import {
  PortableText,
  type PortableTextComponents,
  type PortableTextProps,
} from "next-sanity";
import Image from "next/image";

import { TextTooltip } from "@/components/text-tooltip";
import type { CodeBlock, POST_QUERYResult } from "@/sanity.types";
import { urlFor } from "@/sanity/lib/image";

type PostBody = NonNullable<POST_QUERYResult["post"]>["body"];
type PostImage = Extract<PostBody[number], { _type: "image" }>;

const MAX_IMAGE_WIDTH = 1600;

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="leading-relaxed">{children}</p>,
    h2: ({ children }) => (
      <h2 className="font-heading text-foreground pt-4 text-xl font-bold">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-heading text-foreground pt-2 text-lg font-semibold">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-primary text-muted-foreground border-l-2 pl-4 italic">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc space-y-2 pl-6">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal space-y-2 pl-6">{children}</ol>
    ),
  },
  marks: {
    code: ({ children }) => (
      <code className="bg-muted rounded-sm px-1.5 py-0.5 font-mono text-sm">
        {children}
      </code>
    ),
    link: ({ children, value }) => {
      const isExternal = /^https?:/.test(value?.href ?? "");
      return (
        <a
          href={value?.href}
          className="text-primary underline underline-offset-4"
          {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
        >
          {children}
        </a>
      );
    },
    tooltip: ({ children, value }) => (
      <TextTooltip heading={value?.heading} text={value?.text}>
        {children}
      </TextTooltip>
    ),
  },
  types: {
    codeBlock: ({ value }: { value: CodeBlock }) => (
      <figure className="border-border bg-card overflow-hidden rounded-lg border">
        {value.label && (
          <figcaption className="border-border text-muted-foreground border-b px-4 py-2 font-mono text-xs">
            {value.label}
          </figcaption>
        )}
        <pre className="overflow-x-auto p-4 font-mono text-sm">
          <code>{value.code}</code>
        </pre>
      </figure>
    ),
    image: ({ value }: { value: PostImage }) => {
      if (!value.asset || !value.dimensions) return null;

      const { crop } = value;
      const sourceWidth =
        value.dimensions.width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0));
      const sourceHeight =
        value.dimensions.height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0));
      const width = Math.round(Math.min(sourceWidth, MAX_IMAGE_WIDTH));

      return (
        <figure>
          <Image
            src={urlFor(value).width(width).url()}
            alt={value.alt}
            width={width}
            height={Math.round((width * sourceHeight) / sourceWidth)}
            sizes="(min-width: 896px) 880px, 100vw"
            className="rounded-lg"
          />
          {value.caption && (
            <figcaption className="text-muted-foreground mt-2 text-sm">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export function RichText({ value }: { value: PortableTextProps["value"] }) {
  return <PortableText value={value} components={components} />;
}
