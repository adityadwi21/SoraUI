/** Turns changesets into one Keep a Changelog entry for the whole repository. */

const SECTIONS = [
  "Added",
  "Changed",
  "Deprecated",
  "Removed",
  "Fixed",
  "Security",
];
const BUMPS = ["patch", "minor", "major"];
const DEFAULT_SECTION = { patch: "Fixed", minor: "Added", major: "Changed" };

export function parseChangeset(source) {
  const match = /^---\r?\n([\s\S]*?)\r?\n?---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) throw new Error("A changeset must start with front matter");
  const bumps = [...match[1].matchAll(/:\s*(patch|minor|major)\s*$/gm)].map(
    (line) => line[1],
  );
  const bump = BUMPS.findLast((name) => bumps.includes(name)) ?? "patch";
  return { bump, body: match[2].trim() };
}

function addNotes(notes, body, defaultSection) {
  let section = defaultSection;
  for (const part of body.split(/^(?=### )/m)) {
    const heading = /^### (.+)\n?/.exec(part);
    if (heading) section = heading[1].trim();
    const text = part.slice(heading?.[0].length ?? 0).trim();
    if (!text) continue;
    const list = /^[-*] /.test(text)
      ? text
      : `- ${text.replace(/\n(?=.)/g, "\n  ")}`;
    notes.set(section, [...(notes.get(section) ?? []), list]);
  }
}

function collectNotes(changelog, changesets) {
  const match = /^## \[Unreleased\]\n([\s\S]*?)(?=^## \[|(?![\s\S]))/m.exec(
    changelog,
  );
  if (!match) throw new Error("CHANGELOG.md has no [Unreleased] section");

  const notes = new Map();
  addNotes(notes, match[1], "Changed");
  for (const { bump, body } of changesets) {
    addNotes(notes, body, DEFAULT_SECTION[bump]);
  }
  const rank = (name) => SECTIONS.indexOf(name) + 1 || SECTIONS.length + 1;
  const sections = [...notes].sort(([a], [b]) => rank(a) - rank(b));
  return { match, sections };
}

/** Everything that is merged but not released, one string per note. */
export function unreleasedNotes(changelog, changesets) {
  return collectNotes(changelog, changesets).sections.map(
    ([section, lists]) => ({
      section,
      notes: lists
        .flatMap((list) => list.split(/^[-*] /m))
        .map((note) => note.replace(/\s*\n\s*/g, " ").trim())
        .filter(Boolean),
    }),
  );
}

export function releaseChangelog(changelog, changesets, version, date) {
  const { match, sections } = collectNotes(changelog, changesets);
  const text = sections
    .map(([name, lists]) => `### ${name}\n\n${lists.join("\n")}\n\n`)
    .join("");
  return (
    changelog.slice(0, match.index) +
    `## [Unreleased]\n\n## [${version}] - ${date}\n\n${text}` +
    changelog.slice(match.index + match[0].length)
  );
}
