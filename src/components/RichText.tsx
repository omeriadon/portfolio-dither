import { Fragment } from "react";

/** U+F8FF is Apple's private-use logo glyph; it only renders on Apple platforms, so swap it for an SVG. */
const APPLE_GLYPH = "";

function AppleLogo() {
  return (
    <svg
      role="img"
      aria-label="Apple"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="inline-block h-[1em] w-[1em] align-[-0.125em]"
    >
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

/**
 * Renders plain text, replacing the Apple logo glyph with an inline SVG that works everywhere.
 * The logo and the word after it are kept together so they wrap onto a new line as one unit.
 */
export function RichText({ text }: { text: string }) {
  const [first, ...rest] = text.split(APPLE_GLYPH);
  return (
    <>
      {first}
      {rest.map((part, i) => {
        const [, word, after] = part.match(/^([\s\u00A0]*\S*)([\s\S]*)$/)!;
        return (
          <Fragment key={i}>
            <span className="whitespace-nowrap">
              <AppleLogo />
              {word}
            </span>
            {after}
          </Fragment>
        );
      })}
    </>
  );
}
