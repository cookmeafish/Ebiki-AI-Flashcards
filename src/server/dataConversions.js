// Every ONE-TIME conversion of stored data, and what it ships (the owner, 2026-12-13: people who already have Ebiki
// must never end up with corrupted or bugged data). A change to how data is stored ships a conversion that:
//   - runs once (a marker), and running it again changes nothing;
//   - backs up first, checked byte for byte, and reuses that backup after a crash (never a second, half-moved one);
//   - never removes what it could not read (unreadable = keep), and says so when it cannot finish (a notice);
//   - skips an offline or read-only folder and tries again at the next start;
//   - can be undone in one click (Settings) and from the command line;
//   - is proven on invented folders of every older release plus broken ones, through the REAL app (fixtureCheck).
// dataConversions.test.js fails when a migration file or a *_MARKER constant is not listed here, or a listed file is
// missing. Paths are relative to the app folder.
export const DATA_CONVERSIONS = [
  {
    id: 'deck-records',
    since: '1.83.0',
    what: 'one teaching record per deck',
    marker: 'modes/.deck-records.json',
    // What an OLDER build does with converted data (the update rollback, scripts/update-guard.mjs): 'reads' = it
    // still works on it (rolling back over it is safe), 'refuses' = it would misread it (no automatic rollback once
    // this marker was written during probation). Every entry says which. Here the storage shape is unchanged
    // (modes/<folder>/config.json, the same fields; only duplicate records were merged), so older builds read it.
    olderBuild: 'reads',
    files: ['src/utils/deckMigration.js', 'src/server/deckMigrationRoute.js', 'src/server/deckRestore.js'],
    tests: ['src/utils/deckMigration.test.js', 'src/server/deckMigrationRoute.test.js', 'scripts/restore-deck-records.test.js', 'src/keys/deck-one-record.test.js'],
    undo: { settings: 'src/components/SettingsModal.jsx', command: 'scripts/restore-deck-records.mjs' },
    fixtureCheck: 'dev/data-fixtures/deck-move-check.mjs',
    plan: 'docs/plans/2026-12-13-safe-deck-conversion.md',
  },
]
