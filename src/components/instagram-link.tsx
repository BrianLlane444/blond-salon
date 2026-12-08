import type { ReactNode } from "react";
import { salon } from "@/lib/salon";

export function InstagramLink({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <a href={salon.instagramUrl} className={className} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
