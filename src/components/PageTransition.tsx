import { ViewTransition } from "react";

/**
 * Slides a page's content based on where it sits, not on how you got there, so it also works with the
 * browser's back/forward buttons. The home page lives on the left and other pages on the right:
 * home → projects slides everything left, projects → home slides it right.
 * Wrap each page.tsx in this; layouts persist across navigations, so enter/exit never fire there.
 */
export function PageTransition({
  side,
  children,
}: {
  side: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <ViewTransition enter={`enter-from-${side}`} exit={`exit-to-${side}`} default="none">
      {children}
    </ViewTransition>
  );
}

/** Morphs the same element (e.g. a project's icon) between its spots on two pages. */
export function Shared({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
