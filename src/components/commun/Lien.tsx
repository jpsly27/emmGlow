"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useCoquille } from "./Coquille";

/** Lien interne : ancre douce dans la page, enseigne qui s’allume vers une autre page. */
export function Lien({ href, onClick, ...reste }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { aller } = useCoquille();
  return (
    <Link
      href={href}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        aller(href);
      }}
      {...reste}
    />
  );
}
