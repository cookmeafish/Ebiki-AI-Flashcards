# Question bank 2.1: fixes for the 9 questions oversight held (2026-11-24)

File: `dev/careers/sources/security-plus-sy0-701/bank/2-1.json`. Each changed question had `rev` raised by one (all now rev 2); keys, scenes and decisions are unchanged. None is stamped. `node dev/careers/build-bank.mjs security-plus-sy0-701 --preview --allow-short` prints `no problems` (the C10 "look at it in pass 3" warnings on b0dd9537.6 and be91575f.3 were there before).

Notes: 1 and 2, state actors do sell access and run extortion (CISA AA24-241A, AA22-187A, MITRE G0117), so the stem clues decide, no absolute about states. 3, option and why use the same name. 4, the stem gives no approval status. 5, hack-and-leak operations exist, so "usually". 6, a rival company is not an SY0-701 actor type, so the stem says "who" instead of "actor types". 7, blackmail can demand an action. 8, unsourced frequency. 9, groups acting for a state in a conflict (AA22-110A).

One line per change (old -> new, note number):

- i2-1-b0dd9537.6 (note 1) stem: "A threat analyst at a freight broker finds an auction on a criminal forum selling ready access to the broker's network. The seller offers escrow, a help desk for buyers and discounts on bulk purchases." -> "A threat analyst at a freight broker finds an auction on a criminal forum selling ready access to the broker's network. The seller offers escrow, a help desk for buyers and discounts on bulk purchases, and nothing in the listing ties the seller to any government."
- i2-1-b0dd9537.6 (note 1) options.1.why: "A state actor would keep the access for its own goals rather than sell it." -> "Nothing ties the seller to a government, and the escrow, buyer help desk and bulk discounts point to a business run for profit."
- i2-1-b0dd9537.7 (note 2) options.2.why: "State actors seeking secrets keep them quiet rather than sell silence." -> "Nothing points to a government; a payment demand with a one week deadline marks profit driven extortion by a criminal group."
- i2-1-75573ecf.1 (note 3) options.2.why: "A white hat is an authorized, ethical hacker, not a low-skill attacker." -> "An ethical (white hat) hacker is authorized; it is not the old name for a low-skill attacker."
- i2-1-be91575f.2 (note 4) options.0.why: "Data leaving for an unknown site without approval is exfiltration, the act the evidence shows." -> "Data leaving for an unknown site is an exfiltration sign, the act the evidence shows so far."
- i2-1-be91575f.3 (note 5) options.0.why: "Spies keep stolen data hidden. Posting it publicly is the opposite." -> "Spies usually keep stolen data hidden, and nothing here shows an intelligence aim. Posting it publicly points elsewhere."
- i2-1-7441fae3.6 (note 6) stem: "A security architect at a defense electronics maker lists the actor types most often behind espionage against firms like hers." -> "A security architect at a defense electronics maker lists who is most often behind espionage against firms like hers."
- i2-1-7441fae3.6 (note 6) detail: "lists the actor types most often behind espionage" -> "lists who is most often behind espionage"
- i2-1-32e687a4.0 (note 7) options.1.why: "That is blackmail, a money tactic." -> "That is blackmail, a threat made to get payment or an action."
- i2-1-a602bca1.1 (note 8) options.3.why: "Revenge most often comes from current or former insiders." -> "Revenge often comes from current or former insiders."
- i2-1-065ea13c.5 (note 9) options.1.t: "A nation-state is behind it" -> "It is carried out by or for a nation-state"
- i2-1-065ea13c.5 (note 9) options.1.why: "War requires a nation-state attacker." -> "In war the attack comes from state forces or from groups acting for a state in an armed conflict."
