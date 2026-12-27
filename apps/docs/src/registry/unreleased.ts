/**
 * What is merged but not on npm yet, read from CHANGELOG.md and `.changeset`
 * when the site is built. It empties itself when a version is prepared.
 */
import {
  parseChangeset,
  unreleasedNotes,
} from "../../../../scripts/release-notes.mjs";
import changelog from "../../../../CHANGELOG.md?raw";

const files = import.meta.glob<string>(
  ["../../../../.changeset/*.md", "!../../../../.changeset/README.md"],
  { query: "?raw", import: "default", eager: true },
);

export const UNRELEASED = unreleasedNotes(
  changelog,
  Object.keys(files)
    .sort()
    .map((path) => parseChangeset(files[path]!)),
);
