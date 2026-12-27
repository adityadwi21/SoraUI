import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseChangeset,
  releaseChangelog,
  unreleasedNotes,
} from "./release-notes.mjs";

const CHANGELOG = `# Changelog

## [Unreleased]

### Fixed

- Written by hand.

## [0.2.0] - 2026-12-27

### Added

- Old entry.
`;

test("reads the bump and the notes of a changeset", () => {
  assert.deepEqual(
    parseChangeset(
      '---\n"@soraui/react": minor\n"@soraui/hooks": patch\n---\n\nNew `Kbd` component.\n',
    ),
    { bump: "minor", body: "New `Kbd` component." },
  );
});

test("moves changesets and hand-written notes into the new version", () => {
  const result = releaseChangelog(
    CHANGELOG,
    [
      { bump: "patch", body: "Tooltip stays open." },
      { bump: "minor", body: "New `Kbd` component.\nWith sizes." },
    ],
    "0.3.0",
    "2027-01-05",
  );
  assert.equal(
    result,
    `# Changelog

## [Unreleased]

## [0.3.0] - 2027-01-05

### Added

- New \`Kbd\` component.
  With sizes.

### Fixed

- Written by hand.
- Tooltip stays open.

## [0.2.0] - 2026-12-27

### Added

- Old entry.
`,
  );
});

test("keeps the headings and lists a changeset brings along", () => {
  const result = releaseChangelog(
    CHANGELOG,
    [
      {
        bump: "minor",
        body: "### Changed\n\n- One.\n- Two.\n\n### Fixed\n\n- Three.",
      },
    ],
    "0.3.0",
    "2027-01-05",
  );
  assert.match(
    result,
    /### Changed\n\n- One\.\n- Two\.\n\n### Fixed\n\n- Written by hand\.\n- Three\.\n\n## \[0\.2\.0\]/,
  );
});

test("fails without an Unreleased section", () => {
  assert.throws(
    () => releaseChangelog("# Changelog\n", [], "0.3.0", "2027-01-05"),
    /Unreleased/,
  );
});

test("lists the unreleased notes one by one", () => {
  assert.deepEqual(
    unreleasedNotes(CHANGELOG, [
      { bump: "minor", body: "- One,\n  on two lines.\n- Two." },
      { bump: "patch", body: "Three." },
    ]),
    [
      { section: "Added", notes: ["One, on two lines.", "Two."] },
      { section: "Fixed", notes: ["Written by hand.", "Three."] },
    ],
  );
});

test("has nothing to list right after a release", () => {
  const released = releaseChangelog(CHANGELOG, [], "0.3.0", "2027-01-05");
  assert.deepEqual(unreleasedNotes(released, []), []);
});
