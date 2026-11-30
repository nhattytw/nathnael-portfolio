"use client";

import { Suspense, use } from "react";
import { Globe } from "lucide-react";

interface LiveLinkProps {
  url: string;
  /** Whether the site is up and still shows the project; checked on the server. */
  isLive: Promise<boolean>;
  className?: string;
  iconClassName?: string;
}

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function Link({ url, isLive, className, iconClassName }: LiveLinkProps) {
  if (!use(isLive)) return null;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      <Globe className={iconClassName} /> {host(url)}
    </a>
  );
}

/** A link to a project's site, hidden while the site is down or no longer shows the project. */
export function LiveLink(props: LiveLinkProps) {
  return (
    <Suspense fallback={null}>
      <Link {...props} />
    </Suspense>
  );
}
