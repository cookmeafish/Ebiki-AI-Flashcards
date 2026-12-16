# 3.4 bank, batch 3: decisions per card (written before any question)

Cards: the 15 cards of 3.4 that had no questions (build-bank C22 "has no questions"). One decision per question; nothing a
sibling card in 3.4 or a row of `dev/careers/briefs/decisions-for-3-4.md` already asks. Six questions per card, each with
a reason in `bank/short.json`. Sources: the card, chapter d3-knowledge.r12 section 3.4, and primary sources read this
run: NIST SP 800-34 Rev. 1 (3.4.1, 3.4.2, 5.1.3), NIST SP 800-53 Rev. 5 (CP-6, CP-9, PE-9, PE-11), NIST SP 800-209
(2.11.5, DP-SS-R10/R11, IS-SS-R5/R7/R8/R10). Power questions carry no figures that no neutral source gives.

Sibling decisions avoided (and where they already are): a point-in-time backup after a deletion reached both cluster
nodes (8f93d34f.4); a hot site's data feed by replication (cd363a96.4); warm site plus distance in one offer
(33c884d9.5); a minute's pause picks a cluster over fault tolerance (4d012c0f.3); a pair of power supplies as fault
tolerance (4d012c0f.6); bandwidth for a growing offsite copy (37be8c67.5); tested offline backups against ransomware
(2.4 .3); generators and chillers against an attacker cutting the grid (2.4 .8); a backup key reaching the restore site
and an unbacked-up database certificate (1.4).

## i3-4-61e60577 Load balancing vs. clustering
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what sets the two apart (independent servers vs nodes acting as one system) |
| .1 | definition, 1 | how each one notices a failed server (health checks vs heartbeats) |
| .2 | scenario, 1 | stateless web front end that must grow: load balancing |
| .3 | scenario, 1 | one database whose copies must never disagree, on shared storage: clustering |
| .4 | scenario, 2 | a two-node cluster split in half and both halves wrote: quorum |
| .5 | scenario, 2 | the standby node of a cluster sits idle and the budget objects: active/active |

## i3-4-09c1e446 Warm site
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what a warm site is |
| .1 | definition, 1 | what a warm site still needs before it can run work (restore and setup) |
| .2 | scenario, 1 | name the site type from what is installed and how data gets there |
| .3 | scenario, 1 | how much data a warm site restored from nightly backups can lose |
| .4 | scenario, 2 | a drill fails because the site's servers no longer match production: keep it maintained |
| .5 | scenario, 2 | the backups it restores from sit only in the main office: they must survive the main site |

## i3-4-381665e2 Geographic dispersion
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what geographic dispersion is |
| .1 | definition, 1 | what it does not protect against (corruption copied everywhere) |
| .2 | scenario, 1 | primary and recovery site on the same fault line: the weakness is dispersion |
| .3 | scenario, 1 | a far recovery region in another country: data sovereignty limits the choice |
| .4 | scenario, 2 | synchronous copies to a very distant site slow every write: distance against latency |
| .5 | scenario, 2 | an app spread over zones of one region must survive a region-wide event: a second region |

## i3-4-379545dc Backups
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what a backup is |
| .1 | definition, 1 | what the 3-2-1 rule asks |
| .2 | scenario, 1 | which part of 3-2-1 a set of copies misses (two media types) |
| .3 | scenario, 2 | the backup server is reachable with the production admin account: an immutable or offline copy |
| .4 | scenario, 1 | a rebuild stalls on missing installers and license keys: back up system software too |
| .5 | scenario, 2 | malware hid longer than the backups are kept: retention |

## i3-4-b37aeb7c Onsite vs. offsite backups
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what an offsite backup is |
| .1 | definition, 1 | how the two compare (speed against surviving the site) |
| .2 | scenario, 1 | only a cloud copy, and small restores take hours: add an onsite copy |
| .3 | scenario, 1 | a fire took the server room and the backup appliance in it: an offsite copy was missing |
| .4 | artifact, 2 | which listed copy is really offsite (a basement vault in the same building is not) |
| .5 | scenario, 2 | tapes go offsite once a week: the offsite copy's age sets the loss in a site disaster |

## i3-4-51b563e0 Frequency (backups)
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what backup frequency is |
| .1 | definition, 1 | what frequency decides (how much recent data can be lost) |
| .2 | scenario, 1 | a one-hour loss limit with nightly backups: at least hourly |
| .3 | scenario, 1 | rarely changing data that may lose a week: weekly is enough (cost) |
| .4 | scenario, 1 | a crash in the afternoon after a night backup: the work since that backup is lost |
| .5 | scenario, 2 | restores are too slow and someone proposes more frequent backups: frequency does not fix restore time |

## i3-4-95d90355 Encryption (backups)
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what backup encryption is |
| .1 | definition, 1 | what a lost key means (the backup cannot be restored) |
| .2 | scenario, 1 | a stolen backup drive: encryption is the control that prevents the breach |
| .3 | scenario, 1 | the key file is written onto the same media as the backup: keep keys apart |
| .4 | scenario, 2 | a belief that encrypted backups are safe from ransomware: encryption does not stop deletion |
| .5 | scenario, 2 | backups are encrypted at the cloud provider but sent there in plain text: encrypt in transit |

## i3-4-4a34f17a Snapshots
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what a snapshot is |
| .1 | definition, 1 | what a snapshot usually stores (changes since it was taken) |
| .2 | scenario, 1 | a quick way back before a risky update: a snapshot |
| .3 | scenario, 1 | the storage array failed and took the snapshots with it: they are not independent backups |
| .4 | scenario, 2 | a reverted VM is a month behind on patches: patch before use |
| .5 | scenario, 2 | months of old snapshots slow a VM: remove the ones not needed |

## i3-4-0c39a8dc Recovery (backup)
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what recovery from backup is |
| .1 | definition, 1 | the two measures a recovery is judged by (time and data lost) |
| .2 | scenario, 1 | backup jobs report success but nobody ever restored: test restores |
| .3 | scenario, 1 | ransomware cleanup: confirm the cause is contained before restoring |
| .4 | scenario, 2 | many systems down at once: restore in the business impact analysis order |
| .5 | scenario, 2 | a restore onto new hardware fails: plan compatible hardware and keep images |

## i3-4-f4565630 Replication
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what replication is |
| .1 | definition, 1 | why it is not a backup (it copies mistakes too) |
| .2 | scenario, 1 | zero data loss between two close sites: synchronous |
| .3 | scenario, 1 | with asynchronous replication, what a failover loses (changes not yet sent) |
| .4 | scenario, 2 | the replica fell hours behind unnoticed: monitor the lag |
| .5 | scenario, 2 | replication runs over the internet in plain text: protect the link |

## i3-4-48d966c0 Journaling
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what journaling is |
| .1 | definition, 1 | the order it follows (log the change, then apply it) |
| .2 | scenario, 1 | a file system comes back consistent in seconds after a crash: journaling |
| .3 | scenario, 2 | a bad update at a known minute: restore the full backup and replay logs to just before it |
| .4 | scenario, 2 | the disk holding data and journal died: journaling is not a backup |
| .5 | scenario, 2 | one saved log is missing: the roll forward stops at the gap |

## i3-4-627a7b0d Power: generators and UPS
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what power resilience covers (short-term, long-term, redundant supplies and feeds) |
| .1 | definition, 1 | what a PDU does |
| .2 | scenario, 1 | the grid stayed up but a server's only power supply failed: a second supply |
| .3 | scenario, 1 | both supplies were on one circuit and its breaker tripped: separate circuits |
| .4 | scenario, 2 | the order of the layers from the grid to the server |
| .5 | scenario, 2 | each part passed its own test but the chain failed in an outage: test them together |

## i3-4-0dbb5d2d Generators
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what a generator is for |
| .1 | definition, 1 | why it needs a UPS in front (start-up delay) |
| .2 | scenario, 1 | a storm outage expected to last days: a generator |
| .3 | scenario, 1 | the generator ran dry on the first day of a long outage: fuel delivery contracts |
| .4 | scenario, 2 | monthly start-ups without load, then it failed when loaded: test under load |
| .5 | scenario, 2 | the servers had power but overheated: put the cooling on the generator |

## i3-4-adfa5a90 Uninterruptible power supply (UPS)
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what a UPS is |
| .1 | definition, 1 | what it does besides outages (smooths sags and surges) |
| .2 | scenario, 1 | dips under a second reboot the servers: a UPS |
| .3 | scenario, 1 | an outage outlasted the battery and servers crashed: monitoring for a clean shutdown |
| .4 | scenario, 2 | the battery now lasts far less than when new: test and replace batteries |
| .5 | scenario, 2 | equipment that cannot take even the brief transfer gap: an online UPS |

## i3-4-af0a7705 Full, incremental and differential backups
| slot | kind, level | decision |
|---|---|---|
| .0 | definition, 1 | what an incremental backup copies |
| .1 | definition, 1 | what a differential backup copies |
| .2 | scenario, 1 | which sets an incremental restore needs |
| .3 | scenario, 1 | a short nightly window and restores rarely needed: incremental |
| .4 | artifact, 2 | one incremental in the chain is unreadable: how far the restore can go |
| .5 | scenario, 2 | the differential grows close to a full: run full backups more often |
