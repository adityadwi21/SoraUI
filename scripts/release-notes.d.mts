export interface Changeset {
  bump: "patch" | "minor" | "major";
  body: string;
}

export interface NotesSection {
  section: string;
  notes: string[];
}

export function parseChangeset(source: string): Changeset;
export function unreleasedNotes(
  changelog: string,
  changesets: Changeset[],
): NotesSection[];
export function releaseChangelog(
  changelog: string,
  changesets: Changeset[],
  version: string,
  date: string,
): string;
