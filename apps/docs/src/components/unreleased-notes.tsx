import type { ReactNode } from "react";
import { Badge } from "@soraui/react";
import type { NotesSection } from "../../../../scripts/release-notes.mjs";

/** The Markdown that release notes use: code, bold text and links. */
function renderInline(text: string): ReactNode[] {
  return text
    .split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/)
    .filter(Boolean)
    .map((part, i) => {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      if (link) {
        return (
          <a key={i} href={link[2]}>
            {link[1]}
          </a>
        );
      }
      if (/^`.+`$/.test(part)) return <code key={i}>{part.slice(1, -1)}</code>;
      if (/^\*\*.+\*\*$/.test(part)) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
}

export function UnreleasedNotes({ sections }: { sections: NotesSection[] }) {
  if (sections.length === 0) return null;
  return (
    <section className="docs-changelog-entry">
      <div className="docs-changelog-meta">
        <Badge variant="outline">Not released yet</Badge>
      </div>
      <h2
        id="unreleased"
        className="docs-intro-h2"
        style={{ marginTop: "0.75rem" }}
      >
        <span>Coming in the next version</span>
        <a href="#unreleased" className="docs-intro-anchor" aria-hidden>
          #
        </a>
      </h2>
      <p className="docs-changelog-lead">
        These changes are finished, but not on npm yet.
      </p>
      {sections.map(({ section, notes }) => (
        <div key={section}>
          <h3>{section}</h3>
          <ul>
            {notes.map((note) => (
              <li key={note}>{renderInline(note)}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
