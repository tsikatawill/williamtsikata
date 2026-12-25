"use client";

import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export const TextTooltip = ({
  heading,
  text,
  children,
}: {
  heading?: string;
  text?: string;
  children: React.ReactNode;
}) => {
  return (
    <Tooltip>
      <TooltipTrigger className="italic underline underline-offset-4">
        {children}
      </TooltipTrigger>
      <TooltipContent>
        <div>
          <p className="font-semibold">{heading}</p>
          <p>{text}</p>
        </div>
      </TooltipContent>
    </Tooltip>
  );
};
