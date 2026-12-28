import { ViewTransition } from "react";

/**
 * Templates re-mount on every navigation, so this ViewTransition gets enter/exit on each
 * route change: a short fade and rise. Named elements (project photos) morph instead.
 */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
