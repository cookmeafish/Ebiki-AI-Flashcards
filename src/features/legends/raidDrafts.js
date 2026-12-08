// RAID DRAFTS (staging): raid bosses being built or waiting for the owner's approval. A draft has everything a raid boss
// has (art, ability, profile, lore, voice, impact files, entrance) and every content test holds it to the same rules
// (they enumerate raid.js RAID_ART = RAID_ORDER + these), but it is NEVER in RAID_ROSTER or RAID_ORDER: no siege, raid
// hero, trophy, power unlock count, Help roster or older build ever meets it, and no stored raid state ever holds its
// index. It is reachable ONLY in the cheat-mode asset view (Raid bosses tab, tagged "Draft") and its test fight, which
// never reads or writes the stored raid (raid.js testRaidState / raidAttemptOutcome with `test`).
// GOING LIVE (after the owner approves it by name), in ONE commit: remove it here, append it to the END of
// RAID_ROSTER (append only, never reorder or reuse an index) and place it in RAID_ORDER (raidDrafts.test.js).
// Its own module so raidProfiles.js can read it without importing raid.js (a cycle), and so a test can stage a fixture.
export const RAID_DRAFTS = ['deathmoth', 'finalcurtain', 'behemoth']
